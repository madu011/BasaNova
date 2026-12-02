export function sanitizeDiagnosticText(value,limit=1800){
  return String(value??"")
    .replace(/Bearer\s+[A-Za-z0-9._~+/-]+=*/gi,"Bearer [redacted]")
    .replace(/((?:password|passwd|token|authorization|api[_-]?key|secret|refresh[_-]?token|access[_-]?token)\s*[:=]\s*)[^\s,;]+/gi,"$1[redacted]")
    .replace(/\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g,"[redacted-token]")
    .slice(0,limit);
}
export function buildIssueReport({type="bug",details="",steps="",expected="",actual="",appVersion="unknown",language="",platform="Android",platformVersion="",events=[],context={}}={}){
  const labels={crash:"Crash report",bug:"Bug report",pronunciation:"Pronunciation correction",other:"Other feedback"};
  const recent=(Array.isArray(events)?events:[]).slice(-12).map((event,index)=>[
    (index+1)+". "+sanitizeDiagnosticText(event.type,80)+" · "+sanitizeDiagnosticText(event.at,50),
    "Message: "+sanitizeDiagnosticText(event.message,1000),
    event.stack?"Stack: "+sanitizeDiagnosticText(event.stack,1400):"",
    "Screen: "+sanitizeDiagnosticText(event.screen,80)
  ].filter(Boolean).join("\n")).join("\n\n")||"No saved error events.";
  return [
    "BasaNova — "+(labels[type]||"Bug report"),
    "App version: "+sanitizeDiagnosticText(appVersion,40),
    "Platform: "+sanitizeDiagnosticText(platform,40)+" "+sanitizeDiagnosticText(platformVersion,40),
    "Course language: "+sanitizeDiagnosticText(language||context.language||"not selected",40),
    "Last screen: "+sanitizeDiagnosticText(context.screen||"unknown",80),"",
    "Description:",sanitizeDiagnosticText(details||"Not provided.",2500),"",
    "Steps to reproduce:",sanitizeDiagnosticText(steps||"Not provided.",1400),"",
    "Expected result:",sanitizeDiagnosticText(expected||"Not provided.",900),"",
    "Actual result:",sanitizeDiagnosticText(actual||"Not provided.",900),"",
    "Recent diagnostic events (stored on this device):",recent,"",
    "Privacy: Shared only after the user chooses a sharing app. Nothing is uploaded automatically."
  ].join("\n");
}

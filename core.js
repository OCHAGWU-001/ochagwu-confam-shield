function riskCheck(text){const t=String(text).toLowerCase();const signals=[];let score=0;
 const rules=[[/urgent|now now|immediately|hurry/,'Urgency pressure',25],[/do\s?n['’]?t tell|do not tell|secret|keep it between/,'Secrecy demand',25],[/gift card|steam card|bitcoin|usdt.*send|send[^.]{0,30}\busdt\b|seed phrase|recovery phrase|private key|\botp\b|\bpin\b/,'Untraceable payment / secret request',35],[/bit\.ly|tinyurl|t\.me\/|wa\.me\/\d{7,}/,'Shortened / chat link',15],[/account.*changed|new account|use this account instead/,'Account-change story',20],[/\bmama\b|\bpapa\b|\bson\b|\bdaughter\b|emergency|hospital|accident/,'Family-emergency story — call back on the known number',20],[/double your|investment.*guaranteed|100% profit/,'Too-good investment promise',30]];
 for(const[re,label,pts]of rules)if(re.test(t)){signals.push(label);score+=pts;}
 score=Math.min(100,score);const verdict=score>=50?'STOP — high risk. No send am. Call the person on their known number first.':score>=25?'SLOW DOWN — risk signals dey. Verify outside this chat before sending.':'No strong signal found — still confirm the account name matches before you send.';
 return{score,signals,verdict};}
function hashId(s){let h=5381;for(const c of String(s))h=((h*33)^c.charCodeAt(0))>>>0;return h.toString(16);}
if(typeof module!=='undefined')module.exports={hashId,riskCheck};

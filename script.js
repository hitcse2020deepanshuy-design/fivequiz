const CUTOFF = 60;

const SECTIONAL_CUTOFF = {
  vocab: 15,
  ca: 15,
  desc: 12,
  banking: 15,
  computer: 15
};

const USERS = {
  "12345601": { password: "123456701", dob:"01-01-2000", name:"Deepanshu Yadav",
    vocab:{scored:16,total:20}, ca:{scored:17,total:20}, desc:{scored:16.5,total:30},
    banking:{scored:18,total:20}, computer:{scored:17,total:20} },
  "12345602": { password: "123456702", dob:"02-02-2000", name:"Nikita Soni",
    vocab:{scored:20,total:20}, ca:{scored:20,total:20}, desc:{scored:12.5,total:30},
    banking:{scored:16,total:20}, computer:{scored:18,total:20} },
  "12345603": { password: "123456703", dob:"10-08-2002", name:"Jyoti Yadav",
    vocab:{scored:20,total:20}, ca:{scored:15,total:20}, desc:{scored:14,total:30},
    banking:{scored:14,total:20}, computer:{scored:16,total:20} },
  "12345604": { password: "123456704", dob:"04-04-2000", name:"Priyanka Dev",
    vocab:{scored:20,total:20}, ca:{scored:15,total:20}, desc:{scored:14,total:30},
    banking:{scored:17,total:20}, computer:{scored:15,total:20} },
  "12345605": { password: "123456705", dob:"05-05-2000", name:"Goyal",
    vocab:{scored:20,total:20}, ca:{scored:12,total:20}, desc:{scored:19,total:30},
    banking:{scored:10,total:20}, computer:{scored:9,total:20} },
  "12345606": { password: "123456706", dob:"06-06-2000", name:"Adweta Sen",
    vocab:{scored:20,total:20}, ca:{scored:15,total:20}, desc:{scored:14,total:30},
    banking:{scored:16,total:20}, computer:{scored:18,total:20} }
};

function genCaptcha() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 5; i++) s += chars[Math.floor(Math.random()*chars.length)];
  document.getElementById("captchaText").textContent = s;
  return s;
}

let CURRENT_CAPTCHA = "";
window.onload = () => CURRENT_CAPTCHA = genCaptcha();

function calculateRankAndPercentile(roll) {
  const totals = Object.entries(USERS).map(([r,u]) => ({
    roll: r,
    total: u.vocab.scored + u.ca.scored + u.desc.scored + u.banking.scored + u.computer.scored
  })).sort((a,b)=>b.total-a.total);

  const totalCandidates = totals.length;
  const rank = totals.findIndex(x => x.roll === roll) + 1;
  const percentile = (((totalCandidates - rank) / totalCandidates) * 100).toFixed(2) + "%";
  return { rank, percentile };
}

function login() {
  const roll = document.getElementById("roll").value.trim();
  const password = document.getElementById("password").value.trim();
  const dob = document.getElementById("dob").value.trim();
  const captchaInput = document.getElementById("captchaInput").value.trim();
  const err = document.getElementById("error");

  if (!roll || !password || !dob || !captchaInput) {
    err.textContent = "Please fill all fields.";
    return;
  }
  if (captchaInput !== CURRENT_CAPTCHA) {
    err.textContent = "Invalid CAPTCHA.";
    CURRENT_CAPTCHA = genCaptcha();
    return;
  }
  if (!USERS[roll] || USERS[roll].password !== password || USERS[roll].dob !== dob) {
    err.textContent = "Invalid credentials.";
    CURRENT_CAPTCHA = genCaptcha();
    return;
  }

  const u = USERS[roll];
  const totalObtained = (u.vocab.scored + u.ca.scored + u.desc.scored + u.banking.scored + u.computer.scored).toFixed(1);

  const finalStatus =
    u.vocab.scored >= SECTIONAL_CUTOFF.vocab &&
    u.ca.scored >= SECTIONAL_CUTOFF.ca &&
    u.desc.scored >= SECTIONAL_CUTOFF.desc &&
    u.banking.scored >= SECTIONAL_CUTOFF.banking &&
    u.computer.scored >= SECTIONAL_CUTOFF.computer &&
    totalObtained >= CUTOFF;

  document.getElementById("name").textContent = u.name;
  document.getElementById("rollShow").textContent = roll;
  document.getElementById("vocab").textContent = `${u.vocab.scored}/${u.vocab.total}`;
  document.getElementById("ca").textContent = `${u.ca.scored}/${u.ca.total}`;
  document.getElementById("desc").textContent = `${u.desc.scored}/${u.desc.total}`;
  document.getElementById("banking").textContent = `${u.banking.scored}/${u.banking.total}`;
  document.getElementById("computer").textContent = `${u.computer.scored}/${u.computer.total}`;
  document.getElementById("total").textContent = `${totalObtained} / 110`;
  document.getElementById("cutoff").textContent = CUTOFF;

  const statusEl = document.getElementById("status");
  statusEl.textContent = finalStatus ? "Qualified" : "Not Qualified";
  statusEl.className = finalStatus ? "pass" : "fail";

  const rp = calculateRankAndPercentile(roll);
  document.getElementById("rank").textContent = rp.rank;
  document.getElementById("percentile").textContent = rp.percentile;

  document.getElementById("loginCard").style.display = "none";
  document.getElementById("resultCard").style.display = "block";
}

function logout() {
  document.getElementById("loginCard").style.display = "block";
  document.getElementById("resultCard").style.display = "none";
  ["roll","password","dob","captchaInput"].forEach(id => document.getElementById(id).value = "");
  CURRENT_CAPTCHA = genCaptcha();
}

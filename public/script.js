// Example frontend calls you can drop into your existing public/script.js


async function sendChat(message) {
const res = await fetch('/api/chat', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ message })
});
return res.json(); // { reply }
}


async function checkSymptoms(symptomsArray) {
const res = await fetch('/api/symptom-check', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ symptoms: symptomsArray })
});
return res.json();
}


async function createAppointment(name, datetime, reason) {
const res = await fetch('/api/appointments', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ name, datetime, reason })
});
return res.json();
}
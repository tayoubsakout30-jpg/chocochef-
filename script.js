function v(id){
  return parseInt(document.getElementById(id).value) || 0;
}

function goToOrder(){

  let s="ChocoChef\n\n";

  if(v('spread_2')) s+=`عجينة 2 كغ × ${v('spread_2')}\n`;
  if(v('spread_3')) s+=`عجينة 3 كغ × ${v('spread_3')}\n`;
  if(v('spread_10')) s+=`عجينة 10 كغ × ${v('spread_10')}\n`;

  if(v('pipit_milk')) s+=`بيبيت حليب × ${v('pipit_milk')}\n`;
  if(v('pipit_dark')) s+=`بيبيت سوداء × ${v('pipit_dark')}\n`;
  if(v('pipit_white')) s+=`بيبيت بيضاء × ${v('pipit_white')}\n`;

  document.getElementById('summary').innerText = s;

  document.getElementById('products').classList.add('hidden');
  document.querySelector('button').style.display = 'none';
  document.getElementById('orderPage').classList.remove('hidden');
}

function sendOrder(){

  let name = document.getElementById('name').value;
  let surname = document.getElementById('surname').value;
  let phone = document.getElementById('phone').value;
  let summary = document.getElementById('summary').innerText;

  let message = `${summary}\nالاسم: ${name}\nاللقب: ${surname}\nالهاتف: ${phone}`;

  let token = "8734950139:AAEZjrkK_yNcBCIqu-67d7IxnmnK85pQSlE";
  let chat_id = "8539469656";

  fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chat_id,
      text: message
    })
  });

  alert("تم إرسال الطلب");
}
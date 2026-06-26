function verify(){
const cert=document.getElementById('cert').value.trim();
if(!cert){alert('Enter Registration Number');return;}
document.getElementById('output').innerHTML='Checking...';
const url='https://script.google.com/macros/s/AKfycbxe_panUzT9YlPEuWYoaLS0ArkNoaPIdtVqv13Mry0yKl8jGxRutBZPLEIk67dkKkjRQA/exec?cert='+encodeURIComponent(cert);
fetch(url).then(r=>r.json()).then(data=>{
 if(data.status==='success'){
 document.getElementById('output').innerHTML=`<b>Verified:</b> ${data.verify}<br>
 <b>Reg No:</b> ${data.cert}<br>
 <b>Student:</b> ${data.student}<br>
 <b>Father:</b> ${data.father}<br>
 <b>Course:</b> ${data.course}<br>
 <b>Grade:</b> ${data.grade}<br>
 <b>Result:</b> ${data.result}<br>
 <b>Issue Date:</b> ${data.issue}`;
 }else{
 document.getElementById('output').innerHTML='Certificate Not Found';
 }
}).catch(()=>document.getElementById('output').innerHTML='Server Error');
}

const form = document.getElementById('idForm');
const message = document.getElementById('message');
const showBtn = document.getElementById('showIDs');
const idList = document.getElementById('idList');

// استرجاع البيانات المخزنة
let storedIDs = JSON.parse(localStorage.getItem('nationalIDs') || '[]');

form.addEventListener('submit', function(e){
  e.preventDefault();
  
  const id = document.getElementById('nationalID').value.trim();
  
  if(!id) {
    message.textContent = 'الرجاء إدخال الرقم القومي.';
    message.style.color = 'red';
    return;
  }
  
  if(storedIDs.includes(id)) {
    message.textContent = 'الرقم القومي مسجل مسبقًا، لا يمكن التسجيل مرة أخرى.';
    message.style.color = 'red';
  } else {
    storedIDs.push(id);
    localStorage.setItem('nationalIDs', JSON.stringify(storedIDs));
    message.textContent = 'تم تسجيل الرقم القومي بنجاح!';
    message.style.color = 'green';
    form.reset();
  }
});

showBtn.addEventListener('click', function() {
  idList.innerHTML = ''; // تفريغ القائمة قبل العرض
  if(storedIDs.length === 0){
    idList.innerHTML = '<li>لا توجد أرقام مسجلة بعد.</li>';
    return;
  }
  storedIDs.forEach(id => {
    const li = document.createElement('li');
    li.textContent = id;
    idList.appendChild(li);
  });
});

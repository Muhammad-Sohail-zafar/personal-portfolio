 const menuIcon = document.getElementById('menuIcon');
 const navList = document.getElementById('navList');
 const menuIconTag = menuIcon.querySelector('i');

 menuIcon.addEventListener('click', () => {
     navList.classList.toggle('active');
     const isOpen = navList.classList.contains('active');
     menuIconTag.classList.toggle('fa-bars', !isOpen);
     menuIconTag.classList.toggle('fa-xmark', isOpen);
 });

 // Close the mobile menu after a link is clicked
 navList.querySelectorAll('a').forEach(link => {
     link.addEventListener('click', () => {
         navList.classList.remove('active');
         menuIconTag.classList.add('fa-bars');
         menuIconTag.classList.remove('fa-xmark');
     });
 });

 const btn = document.getElementById("send");
 btn.addEventListener("click", () => {
     alert("your mesasge has send")
 })
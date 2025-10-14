let list = document.getElementById('list');
let typing = document.getElementById('typing');


function typeBotMessage(text) {
    let li = document.createElement('li');
    li.className = 'bot-msg';
    list.appendChild(li);

    let i = 0;
    let interval = setInterval(() => {
        li.textContent += text[i];
        i++;
        if (i === text.length) clearInterval(interval);
        list.scrollTop = list.scrollHeight;
    }, 30);
}

function showCourseOptions() {
    let li = document.createElement('li');
    li.className = 'bot-msg';

    li.innerHTML = `
      We offer many courses:
      <div class="course-options">
        <button class="course-btn">Web Development</button>
        <button class="course-btn">Graphic Designing</button>
        <button class="course-btn">Drop-Shipping</button>
        <button class="course-btn">UI and UX Design with AI</button>
      </div>
    `;

    list.appendChild(li);

    li.querySelectorAll('.course-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            handleCourseClick(btn.textContent);
        });
    });

    list.scrollTop = list.scrollHeight;
}

function handleCourseClick(courseName) {
    list.innerHTML += `<li class="user-msg">${courseName}</li>`;
    typing.style.display = "block";

    setTimeout(() => {
        list.innerHTML += `
          <li class="bot-msg">
            Great choice! You can learn more about our ${courseName} course here:
            <a href="https://smit.smu.edu.pk/" target="_blank">smit.smu.edu.pk</a>
          </li>`;
        typing.style.display = "none";
    }, 1500);
}

window.onload = function() {
    typing.style.display = "block";
    setTimeout(() => {
        typing.style.display = "none";
        typeBotMessage("Hello 👋 I'm your SMIT chatbot. How can I help you today?");
        setTimeout(showCourseOptions, 2000);
    }, 1000);
};
function message(e){
    if(e.keyCode === 13){
        let input = e.target;
        let text = input.value.trim();
        if(text === "") return;

        list.innerHTML += `<li class="user-msg">${text}</li>`;
        input.value = "";
        typing.style.display = "block";

        let lower = text.toLowerCase();

        if(["help"].includes(lower)){
            setTimeout(()=>{
                typeBotMessage("Contact us at careers@saylaniwelfare.com");
            }, 1000);
            setTimeout(()=>{
                typeBotMessage("We are available for you: (021) 111 729 526");
                typing.style.display = "none";
            }, 2500);
        } else {
            setTimeout(()=>{
                typeBotMessage("Sorry, I didn't get you 🤔");
                typing.style.display = "none";
            }, 1500);
        }

        setTimeout(()=>{
            list.scrollTop = list.scrollHeight;
        }, 100);
    }
}


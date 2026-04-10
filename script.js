const button = document.querySelector('.btn');

button.addEventListener('click', function() {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: white;
        z-index: 9999;
        display: flex;
        flex-direction: column;
        opacity: 0;
        transition: opacity 0.3s ease-in-out;
    `;
    
    overlay.innerHTML = `
       <div style="
            width: 100%;
            height: 100%;
            overflow-y: auto;
            background: white;
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        ">
            <div style="
                width: 100%;
                background: black;
                color: white;
                margin: 0;
                padding: 20px 0;
                text-align: center;
                top: 0;
                left: 0;
            ">
                <div style="font-size:40px; text-align:left; padding-left: 100px;">
                    <h1 style="color:white; margin:0;">полный прайс</h1>
                </div>
                
                <div style="font-size:20px; text-align:left; padding-left: 100px; margin-bottom:20px;">
                    <p style="color:gray;">прайс по всему что я продаю и предлагаю</p>
                </div>
            </div>

            <div style="
                display: flex;
                flex-direction: row;
                gap: 50px;
                margin-left: 100px;
                margin-top: 20px;
                flex-wrap: wrap;
            ">
                <div style="
                    background: black;
                    color: white;
                    width: 400px;
                    border-radius: 30px;
                    padding: 20px;
                    box-shadow: 0 20px 30px rgba(0, 0, 0, 0.5);
                    box-sizing: border-box;
                ">
                    <img src="photo11.jpg" style="width:100px; height:100px; border-radius:50%; object-fit:cover;">
                    
                    <h6 style="margin: 10px 0 0 0; color:white;">по разработке:</h6>
                    
                    <p>• могу сделать сайт на Django</p>
                    <p>• могу сделать сайт на Flask</p>
                    <p>• могу сделать сайт на FastAPI</p>
                    <p>• могу сделать сайт без БД</p>
                    <p>• могу сделать бот в Discord</p>
                    <p>• могу сделать бот в Viber</p>
                    <p>• постараюсь сделать бот в вашем мессенджере</p>
                    <p>• могу сделать веб-приложение</p>
                    <p>• могу сделать приложение</p>
                    <p>• могу сделать реклам-сайт</p>
                    <p>• могу сделать сайт-переходник</p>
                    <p>• могу сделать сайт-магазин</p>
                </div>
                
                <div style="
                    background: black;
                    color: white;
                    width: 400px;
                    border-radius: 30px;
                    padding: 20px;
                    box-shadow: 0 20px 30px rgba(0, 0, 0, 0.5);
                    box-sizing: border-box;
                ">
                    <img src="photo12.jpg" style="width:100px; height:100px; border-radius:50%; object-fit:cover;">
                    <h6 style="margin: 0 0 10px 0; color:white;">по обучениям:</h6>
                    <p>• делаю обучение по Python</p>
                    <p>• делаю обучение по Js</p>
                    <p>• делаю обучение по Html</p>
                    <p>• делаю обучение по CSS</p>
                    <p>• делаю обучение по Python(все что нужно для старта)</p>
                    <p>• делаю обучение по Js(все что нужно для старта)</p>
                    <p>• делаю обучение по Html(все что нужно для старта)</p>
                    <p>• делаю обучение по CSS(все что нужно для старта)</p>
                    <p>• делаю обучение по использование файлов</p>
                    <p>• так же делаю помощь</p>
                </div>

                <div style="
                    background: black;
                    color: white;
                    width: 400px;
                    border-radius: 30px;
                    padding: 20px;
                    box-shadow: 0 20px 30px rgba(0, 0, 0, 0.5);
                    box-sizing: border-box;
                ">
                    <img src="photo13.jpg" style="width:100px; height:100px; border-radius:50%; object-fit:cover;">
                    <h6 style="margin: 0 0 10px 0; color:white;">по другому:</h6>
                    <p>• бесплатное сотрудничество</p>
                    <p>• нанять меня следить за вашим проектом</p>
                    <p>• нанять меня следить за вашим сайтом</p>
                    <p>• нанять меня следить за вашим ботом</p>
                    <p>• нанять меня следить за вашей программой</p>
                    <p>• нанять меня обновлять ваш сайт</p>
                    <p>• нанять меня обновлять ваше приложение</p>
                    <p>• нанять меня обновлять ваш проект</p>
                    <p>• нанять меня обновлять ваш бот</p>
                    <p>• нанять меня на все</p>
                    <p>• нанять меня на все что то определенное</p>
                </div>
            </div>

            <div style="
                display: flex;
                flex-direction: row;
                gap: 50px;
                margin-left: 100px;
                margin-top: 20px;
                flex-wrap: wrap;
            ">
                <div style="
                    background: #f3f1f1;
                    color: black;
                    box-shadow: 0 20px 30px rgba(0, 0, 0, 0.5);
                    width: 400px;
                    border-radius: 30px;
                    padding: 20px;
                    margin-top: 20px;
                    box-sizing: border-box;
                ">
                    <h6>за все это цена договорная и зависит от моего времени разработки</h6>
                </div>

                <div style="
                    background: #f3f1f1;
                    color: black;
                    box-shadow: 0 20px 30px rgba(0, 0, 0, 0.5);
                    width: 400px;
                    border-radius: 30px;
                    padding: 20px;
                    margin-top: 20px;
                    box-sizing: border-box;
                ">
                    <h6>за все это цена договорная и зависит от вашего заказа и ваших желаний</h6>
                </div>

                <div style="
                    background: #f3f1f1;
                    color: black;
                    box-shadow: 0 20px 30px rgba(0, 0, 0, 0.5);
                    width: 400px;
                    border-radius: 30px;
                    padding: 20px;
                    margin-top: 20px;
                    box-sizing: border-box;
                ">
                    <h6>зависит от того какая будет зарплата и что нужно будет мне делать</h6>
                </div>
            </div>

            <div style="
                background: #f3f1f1;
                color: black;
                box-shadow: 0 20px 30px rgba(0, 0, 0, 0.5);
                width: 1300px;
                border-radius: 30px;
                margin-left:100px;
                padding: 20px;
                margin-top: 20px;
                box-sizing: border-box;
            ">
                <h6>так же вы можете заказать у меня то,что вы хотите,если я смогу это сделать-заказ будет принят,тут тоже цена договорная</h6>
            </div>
            
            <div style="height: 100px;"></div>
        </div>
    `;

    const closeButton = document.createElement('button');
    closeButton.id = 'closeModal';
    closeButton.innerHTML = '✕';
    closeButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        border-radius: 50%;
        object-fit: cover;
        padding: 10px 20px;
        background: rgba(0, 0, 0, 0.2);
        backdrop-filter: blur(10px);
        color: white;
        border: 2px solid white;
        width: 100px;
        height: 100px;
        margin-bottom:600px;
        cursor: pointer;
        z-index: 10001;
        transition: all 0.3s ease;
        font-size: 20px;
    `;
    
    closeButton.onmouseover = function() {
        this.style.background = 'rgba(0, 0, 0, 0.5)';
        this.style.transform = 'scale(1.1)';
        this.style.borderColor = '#000000';
    };
    closeButton.onmouseout = function() {
        this.style.background = 'rgba(0, 0, 0, 0.2)';
        this.style.transform = 'scale(1)';
        this.style.borderColor = 'white';
    };
    
    document.body.appendChild(overlay);
    document.body.appendChild(closeButton);
    
    setTimeout(() => {
        overlay.style.opacity = '1';
    }, 10);
    
    closeButton.addEventListener('click', function() {
        overlay.style.opacity = '0';
        setTimeout(() => {
            overlay.remove();
            closeButton.remove();
        }, 300);
    });
    
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            overlay.style.opacity = '0';
            setTimeout(() => {
                overlay.remove();
                closeButton.remove();
            }, 300);
        }
    });
});


const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    if (button.textContent.trim() === 'преходник') {
        button.addEventListener('click', function() {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: white;
        z-index: 9999;
        display: flex;
        flex-direction: column;
        opacity: 0;
        transition: opacity 0.3s ease-in-out;
    `;
    
    overlay.innerHTML = `
       <div style="
            width: 100%;
            height: 100%;
            overflow-y: auto;
            background: white;
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        ">
            <div style="
                width: 100%;
                background: black;
                color: white;
                margin: 0;
                padding: 20px 0;
                text-align: center;
                top: 0;
                left: 0;
            ">
                <div style="font-size:40px; text-align:left; padding-left: 100px;">
                    <h1 style="color:white; margin:0;">переходник</h1>
                </div>
                
                <div style="font-size:20px; text-align:left; padding-left: 100px; margin-bottom:20px;">
                    <p style="color:gray;">все линки на всё</p>
                </div>
            </div>

            <div style="
                display: flex;
                flex-direction: row;
                gap: 50px;
                margin-left: 100px;
                margin-top: 20px;
                flex-wrap: wrap;
            ">
                <div style="
                    background: black;
                    
                    width: 400px;
                    border-radius: 30px;
                    padding: 20px;
                    box-shadow: 0 20px 30px rgba(0, 0, 0, 0.5);
                    box-sizing: border-box;
                ">
                    <img src="photo14.jpg" style="width:100px; height:100px; border-radius:50%; object-fit:cover;">
                    
                    <h6 style="margin: 10px 0 0 0; color:white;">Telegram:</h6>
                    
                    <a href="https://t.me/arsenii_coder" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
    <p style="margin: 5px 0;">• TGK</p>
</a>
                    <a href="https://t.me/chat_arsbarxot" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 5px 0;">• Chat</p>
    </a>

    <a href="https://t.me/price_ArsBarxot" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 5px 0;">• Price</p>
    </a>

    <a href="https://t.me/arseniyOtzivi" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 5px 0;">• Отзывы</p>
    </a>

    <a href="https://t.me/full_tutors" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 5px 0;">• ветки</p>
    </a>

    
                </div>
                
                <div style="
                    background: black;
                    
                    width: 400px;
                    border-radius: 30px;
                    padding: 20px;
                    box-shadow: 0 20px 30px rgba(0, 0, 0, 0.5);
                    box-sizing: border-box;
                ">
                    <img src="photo15.jpg" style="width:100px; height:100px; border-radius:50%; object-fit:cover;">
                    <h6 style="margin: 0 0 10px 0; color:white;">мои боты:</h6>
                    <a href="https://t.me/GWIT_FREEBOT" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 5px 0;">• GWIT</p>
    </a>

    <a href="https://t.me/PROBIV_BERXI_BOT" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 5px 0;">• LUPA</p>
    </a>

    <a href="https://t.me/PyWorkingBot" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 5px 0;">• PyWorking</p>
    </a>

    <a href="https://t.me/PyWorkingPremiumBot" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 5px 0;">• PyWorking Premium</p>
    </a>

    <a href="https://t.me/Sherlok_naidetBot" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 5px 0;">• шерлок</p>
    </a>
                </div>
                <div style="
                    background: black;
                    
                    width: 400px;
                    border-radius: 30px;
                    padding: 20px;
                    box-shadow: 0 20px 30px rgba(0, 0, 0, 0.5);
                    box-sizing: border-box;
                ">
                    <img src="photo16.jpg" style="width:100px; height:100px; border-radius:50%; object-fit:cover;">
                    <h6 style="margin: 0 0 10px 0; color:white;">соц-сети:</h6>
                    <a href="https://www.tiktok.com/@barxotars" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 5px 0;">• TikTok</p>
    </a>

    <a href="https://youtube.com/@ars_barxot?si=ZNnGJhEwS1wTXatH" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 5px 0;">• YouTube</p>
    </a>

    <a href="https://t.me/BEPXI" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 5px 0;">• Telegram</p>
    </a>
                </div>
            </div>


            <div style="
                background: #f3f1f1;
                color: black;
                box-shadow: 0 20px 30px rgba(0, 0, 0, 0.5);
                width: 1300px;
                border-radius: 30px;
                margin-left:100px;
                padding: 20px;
                margin-top: 20px;
                box-sizing: border-box;
            ">
                <h6>вы можете пользоваться этими ботами,так же можете написать мне где хотите и зайти в тгк,буду рад каждому:)</h6>
            </div>
            
            <div style="height: 100px;"></div>
        </div>
    `;

    const closeButton = document.createElement('button');
    closeButton.id = 'closeModal';
    closeButton.innerHTML = '✕';
    closeButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        border-radius: 50%;
        object-fit: cover;
        padding: 10px 20px;
        background: rgba(0, 0, 0, 0.2);
        backdrop-filter: blur(10px);
        color: white;
        border: 2px solid white;
        width: 100px;
        height: 100px;
        margin-bottom:600px;
        cursor: pointer;
        z-index: 10001;
        transition: all 0.3s ease;
        font-size: 20px;
    `;
    
    closeButton.onmouseover = function() {
        this.style.background = 'rgba(0, 0, 0, 0.5)';
        this.style.transform = 'scale(1.1)';
        this.style.borderColor = '#000000';
    };
    closeButton.onmouseout = function() {
        this.style.background = 'rgba(0, 0, 0, 0.2)';
        this.style.transform = 'scale(1)';
        this.style.borderColor = 'white';
    };
    
    document.body.appendChild(overlay);
    document.body.appendChild(closeButton);
    
    setTimeout(() => {
        overlay.style.opacity = '1';
    }, 10);
    
    closeButton.addEventListener('click', function() {
        overlay.style.opacity = '0';
        setTimeout(() => {
            overlay.remove();
            closeButton.remove();
        }, 300);
    });
    
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            overlay.style.opacity = '0';
            setTimeout(() => {
                overlay.remove();
                closeButton.remove();
            }, 300);
        }
    });
});
    }
});



const btn2 = document.querySelector('.btn2');
btn2.addEventListener('click', function() {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 20px;
        margin-left:1300px;
        transform: translateX(-50%);
        width: 400px;
        height: 700px;
        border-radius: 20px;
        background: black;
        z-index: 9999;
        display: flex;
        flex-direction: column;
        opacity: 0;
        transition: opacity 0.3s ease-in-out;
        overflow: hidden;
    `;
    
    overlay.innerHTML = `
       <div style="
            width: 500px;
            height: 700px;
            overflow-y: auto;
            background: black;
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        ">
            <div style="
                width: 100%;
                background: black;
                color: white;
                margin-top: 100px;
                padding: 20px 0;
                text-align: left;
                top: 0;
                left: 0;
            ">

             <p style="margin: 0; padding: 0; margin-left:30px;">_______________________________________________________________________________________</p>
                <div style="font-size:10px; text-align:left; padding-left: 30px;">
                    <h1 style="color:white; margin:0; padding:0;">мои соц-сети:</h1>
                </div>
                
                <a href="https://www.tiktok.com/@barxotars" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 0; padding: 0; margin-left:30px;">• TikTok</p>
    </a>
    <a href="https://youtube.com/@ars_barxot?si=ZNnGJhEwS1wTXatH" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 0; padding: 0; margin-left:30px;">• YouTube</p>
    </a>
    <a href="https://t.me/BEPXI" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 0; padding: 0; margin-left:30px;">• Telegram</p>
    </a>

<div style="font-size:10px; text-align:left; padding-left: 30px;">
                    <h1 style="color:white; margin:0; padding:0;">мои каналы/группы:</h1>
                </div>

                <a href="https://t.me/chat_arsbarxot" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 0; padding: 0; margin-left:30px;">• чат</p>
    </a>

    <a href="https://t.me/arsenii_coder" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 0; padding: 0; margin-left:30px;">• ТГК</p>
    </a>

    <a href="https://t.me/price_ArsBarxot" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 0; padding: 0; margin-left:30px;">• прайс</p>
    </a>

    <a href="https://t.me/full_tutors" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 0; padding: 0; margin-left:30px;">• ветки</p>
    </a>

    <a href="https://t.me/arseniyOtzivi" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 0; padding: 0; margin-left:30px;">• отзывы</p>
    </a>


    <div style="font-size:10px; text-align:left; padding-left: 30px;">
                    <h1 style="color:white; margin:0; padding:0;">связь со мной:</h1>
                </div>


                <a href="https://t.me/BEPXI" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 0; padding: 0; margin-left:30px;">• Telegram</p>
    </a>

    <a href="https://www.tiktok.com/@barxotars" style="color: gray; text-decoration: none; font-size: 14px; transition: color 0.3s ease;" onmouseover="this.style.color='white'" onmouseout="this.style.color='gray'">
        <p style="margin: 0; padding: 0; margin-left:30px;">• TikTok</p>
    </a>

    <p style="margin: 0; padding: 0; margin-left:30px;">_______________________________________________________________________________________</p>

<div style="font-size:10px; text-align:left; padding-left: 30px;">
                    <h1 style="color:white; margin:0; padding:0;">Арсєній</h1>
                </div>
    <p style="margin: 0; padding: 0; margin-left:30px;">жду всех желающих в тгк</p>



            </div>
            
    `;
const closeButton = document.createElement('button');
    closeButton.id = 'closeModal';
    closeButton.innerHTML = '✕';
    closeButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        border-radius: 50%;
        object-fit: cover;
        padding: 10px 20px;
        background: rgba(0, 0, 0, 0.2);
        backdrop-filter: blur(10px);
        color: white;
        border: 2px solid white;
        width: 100px;
        height: 100px;
        margin-bottom:600px;
        margin-right:20px;
        cursor: pointer;
        z-index: 10001;
        transition: all 0.3s ease;
        font-size: 20px;
    `;
    
    closeButton.onmouseover = function() {
        this.style.background = 'rgba(0, 0, 0, 0.5)';
        this.style.transform = 'scale(1.1)';
        this.style.borderColor = '#000000';
    };
    closeButton.onmouseout = function() {
        this.style.background = 'rgba(0, 0, 0, 0.2)';
        this.style.transform = 'scale(1)';
        this.style.borderColor = 'white';
    };
    
    document.body.appendChild(overlay);
    document.body.appendChild(closeButton);
    
    setTimeout(() => {
        overlay.style.opacity = '1';
    }, 10);
    
    closeButton.addEventListener('click', function() {
        overlay.style.opacity = '0';
        setTimeout(() => {
            overlay.remove();
            closeButton.remove();
        }, 300);
    });
    
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            overlay.style.opacity = '0';
            setTimeout(() => {
                overlay.remove();
                closeButton.remove();
            }, 300);
        }
    });
});
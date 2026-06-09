const campaignConfig = {
  fundingGoal: 8000000,
  fundingRaised: 4720000,
  backerCount: 1386,
  supportIncrement: 1200,
  marketingBudget: [
    {
      label: "互動網站與角色文本體驗",
      percent: 28,
      color: "#7fbec1",
      note: "建立雨聲販賣所終端機、角色訊息支線與募資導流。"
    },
    {
      label: "社群解謎與短影音",
      percent: 24,
      color: "#7ba493",
      note: "發布雨聲檔案、失蹤線索、演員角色短片與限時任務。"
    },
    {
      label: "前導預告與聲音素材",
      percent: 22,
      color: "#c54f58",
      note: "製作視覺預告、聲音設計試聽包與影院前導素材。"
    },
    {
      label: "媒體公關與影展曝光",
      percent: 16,
      color: "#c6a15d",
      note: "影展報名、公關稿、導演專訪與類型片社群合作。"
    },
    {
      label: "戶外與地下場域活動",
      percent: 10,
      color: "#506265",
      note: "捷運出口聲音裝置、雨夜快閃與首映沉浸活動。"
    }
  ]
};

const characterData = {
  lin: {
    status: "LIN-CHE / ONLINE",
    signal: "RAIN SIGNAL 71%",
    name: "林澈",
    intro:
      "我在一段商業素材裡聽見雨安的聲音。那不是雜訊，也不是幻覺。她只留下同一句話：不要相信晴天。",
    choices: [
      {
        label: "詢問聲音來源",
        user: "那段聲音是在哪裡錄到的？",
        reply:
          "忠孝復興站旁的巷子。錄音筆指向地面時，頻譜裡多出一條我從沒見過的波形。像有人把記憶壓進雨水裡。"
      },
      {
        label: "要求播放雨安聲音",
        user: "我想聽你妹妹留下的訊息。",
        reply:
          "你會先聽見雨，然後是很遠的電流聲。她的聲音像從牆裡滲出來：不要相信晴天。第二次播放時，背景多了一個男人的呼吸。"
      }
    ]
  },
  shen: {
    status: "SHEN-WU / ARCHIVE ACCESS",
    signal: "MEMORY PRICE ACTIVE",
    name: "沈霧",
    intro:
      "歡迎來到雨聲販賣所。你想買一段懺悔、一句遺言，還是一個能讓某人閉嘴的祕密？",
    choices: [
      {
        label: "質問她的倫理",
        user: "把別人的記憶拿來交易，妳不覺得殘忍嗎？",
        reply:
          "殘忍的是假裝記憶只屬於個人。城市替每個人承受聲音，也替每個人保存證詞。我只是替雨水標價。"
      },
      {
        label: "購買林雨安檔案",
        user: "我要林雨安失蹤前的最後一段雨聲。",
        reply:
          "那是禁售檔案。不是因為她重要，而是因為她知道晴域科技如何把晴天製造成另一種監控。"
      }
    ]
  },
  zhou: {
    status: "ZHOU-YINGBAI / SECURE LINE",
    signal: "CLEAR SKY PROTOCOL",
    name: "周映白",
    intro:
      "你把監控說得太浪漫了。城市需要秩序，人民需要被保護。晴域科技只是比政府更早承認這件事。",
    choices: [
      {
        label: "追問晴天計畫",
        user: "晴天計畫真正控制的是天氣，還是人？",
        reply:
          "天氣只是介面。當我們知道一座城市害怕什麼，就能讓它免於崩潰。你稱之為控制，我稱之為維持清醒。"
      },
      {
        label: "提到林雨安",
        user: "林雨安發現了什麼？",
        reply:
          "她發現資料不是被偷走的，而是被雨主動交出來的。可惜她不明白，真相比自由更危險。"
      }
    ]
  },
  yu: {
    status: "LIN-YUAN / CORRUPTED FILE",
    signal: "VOICE FRAGMENT 03",
    name: "林雨安",
    intro:
      "哥，如果你聽見這段聲音，表示雨已經找到你了。不要往地面找，往沒有雨的地方找。",
    choices: [
      {
        label: "回應妹妹",
        user: "雨安，妳在哪裡？",
        reply:
          "我在他們刪不掉的地方。每一次晴天，都是一次格式化。不要讓他們把整座城市曬乾。"
      },
      {
        label: "詢問最後選擇",
        user: "如果要救所有人，我是不是必須刪掉妳？",
        reply:
          "你不是刪掉我。你只是讓我不再被他們播放。哥，失去不是靜音，是終於不用重播。"
      }
    ]
  }
};

const formatCurrency = (value) =>
  new Intl.NumberFormat("zh-TW", {
    style: "currency",
    currency: "TWD",
    maximumFractionDigits: 0
  }).format(value);

const fundingPercentEl = document.querySelector("#fundingPercent");
const progressFillEl = document.querySelector("#progressFill");
const raisedAmountEl = document.querySelector("#raisedAmount");
const goalAmountEl = document.querySelector("#goalAmount");
const backerCountEl = document.querySelector("#backerCount");
const supportButton = document.querySelector("#supportButton");

let raisedAmount = campaignConfig.fundingRaised;
let backerCount = campaignConfig.backerCount;

function renderFunding() {
  const percent = Math.min(100, Math.round((raisedAmount / campaignConfig.fundingGoal) * 100));
  fundingPercentEl.textContent = `${percent}%`;
  progressFillEl.style.width = `${percent}%`;
  raisedAmountEl.textContent = formatCurrency(raisedAmount);
  goalAmountEl.textContent = formatCurrency(campaignConfig.fundingGoal);
  backerCountEl.textContent = new Intl.NumberFormat("zh-TW").format(backerCount);
}

supportButton.addEventListener("click", () => {
  raisedAmount += campaignConfig.supportIncrement;
  backerCount += 1;
  renderFunding();
  supportButton.textContent = "已加入雨聲檔案";
  window.setTimeout(() => {
    supportButton.textContent = `贊助 ${formatCurrency(campaignConfig.supportIncrement)}`;
  }, 1200);
});

const dialogueLog = document.querySelector("#dialogueLog");
const choiceDock = document.querySelector("#choiceDock");
const activeCharacter = document.querySelector("#activeCharacter");
const signalStatus = document.querySelector("#signalStatus");
const characterTabs = document.querySelectorAll(".character-tab");

function addMessage(author, text, type = "character") {
  const message = document.createElement("article");
  message.className = `message ${type}`;
  message.innerHTML = `<strong>${author}</strong><p>${text}</p>`;
  dialogueLog.append(message);
  dialogueLog.scrollTop = dialogueLog.scrollHeight;
}

function renderCharacter(characterKey) {
  const character = characterData[characterKey];
  activeCharacter.textContent = character.status;
  signalStatus.textContent = character.signal;
  dialogueLog.innerHTML = "";
  choiceDock.innerHTML = "";
  addMessage(character.name, character.intro);

  character.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = choice.label;
    button.addEventListener("click", () => {
      addMessage("你", choice.user, "user");
      window.setTimeout(() => addMessage(character.name, choice.reply), 260);
    });
    choiceDock.append(button);
  });
}

characterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    characterTabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    renderCharacter(tab.dataset.character);
  });
});

function renderBudget() {
  const chart = document.querySelector("#budgetChart");
  const list = document.querySelector("#budgetList");
  let accumulated = 0;
  const stops = campaignConfig.marketingBudget.map((item) => {
    accumulated += item.percent;
    return (accumulated / 100) * 360;
  });

  chart.style.setProperty("--a", `${stops[0]}deg`);
  chart.style.setProperty("--b", `${stops[1]}deg`);
  chart.style.setProperty("--c", `${stops[2]}deg`);
  chart.style.setProperty("--d", `${stops[3]}deg`);

  list.innerHTML = campaignConfig.marketingBudget
    .map(
      (item) => `
        <article class="budget-item">
          <span class="budget-swatch" style="background:${item.color}"></span>
          <div>
            <h3>${item.label}</h3>
            <p>${item.note}</p>
          </div>
          <strong>${item.percent}%</strong>
        </article>
      `
    )
    .join("");
}

renderFunding();
renderCharacter("lin");
renderBudget();

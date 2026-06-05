const totalSkills = document.getElementById("total-skills");
const practiceHours = document.getElementById("practice-hours")
const completedSkill = document.getElementById("completed-skills")
const inprogressSkill = document.getElementById("progress-skills")


const skillForm = document.getElementById("skill-form");
const skillName = document.getElementById("skill-name");
const skillCategory = document.getElementById("skill-category");
const skillLevel = document.getElementById("skill-level");
const skillPracticeHours = document.getElementById("skill-hours");
const SkillGoal = document.getElementById("skill-goal");

const levelFilter = document.getElementById("level-filter");
const skillList = document.getElementById("skill-list");

const skills = [];

skillForm.addEventListener("submit", function(event){
    event.preventDefault();
    addSkill();
});

skillLevel.addEventListener("change", function () {
  updatePage();
});

function addSkill(){
    const nameValue = skillName.value;
    const categoryValue = skillCategory.value;
    const levelValue = skillLevel.value;
    const skillPlacticeValue = Number(skillPracticeHours.value);
    const goalValue = SkillGoal.value;

    
    if(nameValue ===""){
        return;
    }
    if(categoryValue ==""){
        return;
    }
    if(levelValue ===""){
        return;
    }
    if(skillPlacticeValue ===""){
        return;
    }
    if(goalValue ===""){
        return;
    }

    const addedSkills ={
  skill: nameValue,
  category: categoryValue,
  level: levelValue,
  hours: skillPlacticeValue,
  goal: goalValue, 
  completed: false
}

skills.push(addedSkills);

skillName.value = "";
skillCategory.value = "";
skillLevel.value = "";
skillPracticeHours.value = "";
SkillGoal.value = "";

updatePage()
}

function renderSkills(){
    skillList.innerHTML = "";
    const skillFilter = levelFilter.value;

    for(let i = 0; i<skills.length; i++){
        const li = document.createElement("li");
        
        const skillText = document.createElement("strong");
        skillText.textContent = skills[i].skill;

        const mainDiv = document.createElement("div");
        mainDiv.classList.add("skill-main");
        const categoryText = document.createElement("span");
        categoryText.textContent = skills[i].category;

        mainDiv.appendChild(skillText);
        mainDiv.appendChild(categoryText);

        const addLevel = document.createElement("span");
        addLevel.classList.add("level-badge");
        addLevel.classList.add(skills[i].level);
        addLevel.textContent = skills[i].level;

        const goalText = document.createElement("span");
        goalText.textContent =skills[i].goal;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Del";
        deleteButton.addEventListener("click", function(){
            skills.splice(i, 1);
            updatePage();
        });

    
    const progressDiv = document.createElement("div");
    progressDiv.classList.add("skill-progress");

    const practice = document.createElement("strong");
    practice.textContent = skills[i].hours + "h";

    const progressTrack = document.createElement("div");
    progressTrack.classList.add("progress-track");

    const progressFill = document.createElement("div");
    progressFill.classList.add("progress-fill");

    if (skills[i].level === "learning") {
      progressFill.classList.add("learning-fill");
    }

    if (skills[i].level === "practicing") {
      progressFill.classList.add("practicing-fill");
    }

    if (skills[i].level === "confident") {
      progressFill.classList.add("confident-fill");
    }

    progressTrack.appendChild(progressFill);
    progressDiv.appendChild(practice);
    progressDiv.appendChild(progressTrack);

        li.appendChild(mainDiv);
        li.appendChild(addLevel);
        li.appendChild(practice);
        li.appendChild(goalText);
        li.appendChild(deleteButton);

        skillList.appendChild(li);
    }
}

function calculateStats() {
  let total = skills.length;
  let totalHours = 0;
  let completedCount = 0;
  let progressCount = 0;

  for (let i = 0; i < skills.length; i++) {
    totalHours = totalHours +skills[i].hours;

    if (skills[i].level === "confident") {
      completedCount = completedCount + 1;
    } else {
      progressCount = progressCount + 1;
    }
  }

  totalSkills.textContent = total;
  practiceHours.textContent = totalHours;
  completedSkill.textContent = completedCount;
  inprogressSkill.textContent = progressCount;
}


function updatePage(){
    renderSkills();
    calculateStats();
}
updatePage();
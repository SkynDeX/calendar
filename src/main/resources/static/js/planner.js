// 현재 날짜
let current_year;
let current_month;
let current_date;
let current_day;

document.addEventListener("DOMContentLoaded", () => {
    console.log("DOCUMENT READY!!");

    // 오늘 날짜
    let today = new Date();
    let today_year = today.getFullYear();
    let today_month = today.getMonth();
    let today_date = today.getDate();
    let today_day = today.getDay();

    // 현재 날짜 셋팅
    setCurrentCalendar(today_year, today_month, today_date, today_day);

    // 현재 <select> UI 렌더링
    setCurrentYearAndMonthSelectUI();

    // 현재 <tr> UI 렌더링
    addCalendarTr();

    // 일정들 출력
    fetchGetCurrentMonthPlans();

    // 이벤트 핸들러
    initEvents();

});


const setCurrentCalendar = (today_year, today_month, today_date, today_day) => {
    console.log('setCurrentCalendar()');

    current_year = today_year;
    current_month = today_month;
    current_date = today_date;
    current_day = today_day;

}

const setCurrentYearAndMonthSelectUI = () => {
    console.log('setCurrentYearAndMonthSelectUI()');

    document.querySelector("#section_wrap select[name='p_year']").value = current_year;
    document.querySelector("#section_wrap select[name='p_month']").value = current_month + 1;

}

const addCalendarTr = () => {
    console.log('addCalendarTr()');

    let thisCalendarStart = new Date(current_year, current_month, 1);
    let thisCalendarStartDate = thisCalendarStart.getDate();            // 현재 월의 첫날
    let thisCalendarStartDay = thisCalendarStart.getDay();              // 현재 월의 첫 요일

    // 마지막 날짜 구하기
    // 현재월의 +1을 하고 0일로 셋팅(0일은 1일 - 1이니까 전월로감)
    let thisCalendarEnd = new Date(current_year, current_month + 1, 0);
    let thisCalendarEndDate = thisCalendarEnd.getDate();            // 현재 월의 마지막날
    let thisCalendarEndDay = thisCalendarEnd.getDay();              // 현재 월의 마지막 요일

    // 달력 구성 날짜 데이터
    let dates = Array();
    let dateCnt = 1;

    for (let i = 0; i < 7 * 6; i++) {   // 주7일에 6주차까지 있기때문에 42칸
        if (i < thisCalendarStartDay || dateCnt > thisCalendarEndDate) {
            dates[i] = 0;
        } else {
            dates[i] = dateCnt;
            dateCnt++;
        }
    }

    // UI(<tr>)
    let tableBody = document.querySelector('#table_calendar tbody');
    let dateIndex = 0;

    for (let i = 0; i < 6; i++) {
        if (i >= 5 && dates[dateIndex] === 0) break;

        let tr = document.createElement('tr');
        for (let j = 0; j < 7; j++) {
            let td = document.createElement('td');

            if (dates[dateIndex] !== 0) {
                let dateDiv = document.createElement('div');
                dateDiv.className = 'date';
                dateDiv.textContent = dates[dateIndex];
                td.appendChild(dateDiv);

                // 일정 등록 버튼 UI
                let writeDiv = document.createElement("div");
                let writeLink = document.createElement('a');
                writeLink.href = "#none";
                writeLink.className = "write";
                writeLink.textContent = 'write';

                writeDiv.appendChild(writeLink);
                td.appendChild(writeDiv);

                // 일정 출력 UI
                let planWrap = document.createElement('div');
                planWrap.className = 'plan_wrap';
                planWrap.id = `date_${dates[dateIndex]}`;

                let planList = document.createElement('ul');
                planList.className = "plan";

                planWrap.appendChild(planList);
                td.appendChild(planWrap);


            }

            tr.appendChild(td);
            dateIndex++;
        }

        tableBody.appendChild(tr);

    }


}


const initEvents = () => {
    console.log('initEvent()');

    document.addEventListener('click', (e) => {

        if (e.target.matches('#section_wrap .btn_pre')) {
            console.log('PRE BUTTON CLICKED');

            setPreMonth();
        }

        if (e.target.matches('#section_wrap .btn_next')) {
            console.log('NEXT BUTTON CLICKED');

            setNextMonth();
        }

        // 일정 등록 버튼 클릭시 모달창
        if (e.target.matches('#section_wrap a.write')) {
            console.log('NEXT BUTTON CLICKED');

            let year = current_year;
            let month = current_month + 1;

            let dateElement = e.target.closest('div').parentElement.querySelector('div.date')
            let date = dateElement ? dateElement.textContent.trim() : "";

            showWritePlanView(year, month, date);

        }

        // 일정 등록 모달 닫기
        if (e.target.matches('#section_wrap input[value="CANCEL"]')) {
            hideWritePlanView();
        }

        // 일정 등록 모달 닫기
        if (e.target.matches('#section_wrap input[value="WRITE"]')) {
            console.log("WRITE BUTTON CLICKED!!");

            let year = document.querySelector("#write_plan select[name='wp_year']").value;
            let month = document.querySelector("#write_plan select[name='wp_month']").value;
            let date = document.querySelector("#write_plan select[name='wp_date']").value;

            let title = document.querySelector("#write_plan input[name='p_title']").value;
            let body = document.querySelector("#write_plan input[name='p_body']").value;
            let file = document.querySelector("#write_plan input[name='p_file']").value;

            if (title === '') {
                alert("INPUT NEW PLAN TITLE!!");
                document.querySelector("#write_plan input[name='p_title']").focus();

            } else if (body === '') {
                alert("INPUT NEW PLAN BODY!!");
                document.querySelector("#write_plan input[name='p_body']").focus();

            } else if (file === '') {
                alert("SELECT IMAGE FILE!!");
                document.querySelector("#write_plan input[name='p_file']").focus();

            } else {
                let inputFile = document.querySelector("#write_plan input[name='p_file']");
                let files = inputFile.files;

                fetchWritePlan(year, month, date, title, body, files[0]);
            }
        }

        if (e.target.matches('#table_calendar a.title')) {
            console.log('PLAN TITLE CLICKED!!', e.target.getAttribute('data-no'));

            fetchGetPlan(e.target.getAttribute('data-no'));
        }

        if (e.target.matches('#show_plan input[value="CLOSE"]')) {
            console.log('PLAN CANCEL CLICKED!!');

            hideDetailPlanView();
        }
        
        if (e.target.matches("#show_plan input[value='DELETE']")) {
            console.log('PLAN DELETE CLICKED!!');

            let no = e.target.getAttribute("data-no");
            fetchRemovePlan(no);

        }
        
        if (e.target.matches("#show_plan input[value='MODIFY']")) {
            console.log('DETAIL MODAL MODIFY CLICKED!!');

            let no = e.target.getAttribute("data-no");

            let year = document.querySelector("#show_plan select[name='dp_year']").value;
            let month = document.querySelector("#show_plan select[name='dp_month']").value;
            let date = document.querySelector("#show_plan select[name='dp_date']").value;
            let title = document.querySelector("#show_plan input[name='p_title']").value;
            let body = document.querySelector("#show_plan input[name='p_body']").value;

            let fileInput = document.querySelector("#show_plan input[name='p_file']");
            let file = fileInput.files[0];

            fetchModifyPlan(no, year, month, date, title, body, file);
        }

    });

    document.addEventListener('change', (e) => {
        if (e.target.matches('#section_wrap select[name="p_year"]')) {
            console.log("p_year CHANGED!!");

            setMonthBySelectChanged();
        }

        if (e.target.matches('#section_wrap select[name="p_month"]')) {
            console.log("p_month CHANGED!!");

            setMonthBySelectChanged();
        }
    });

}

const setPreMonth = () => {
    console.log('setPreMonth()');

    let yearSelect = document.querySelector('select[name="p_year"]');
    let monthSelect = document.querySelector('select[name="p_month"]');

    if (yearSelect.value == 2024 && monthSelect.value == 1) {
        alert("2024년도 이전은 조회할수 없어요");
        return;
    }

    let temp_year = current_year;
    let temp_month = current_month - 1;

    // if (temp_month <= -1) {
    //     temp_year -= 1;
    //     temp_month = 11;
    // }

    let preCalendar = new Date(temp_year, temp_month, 1);

    // 현재 날짜 새로 셋팅
    setCurrentCalendar(
        preCalendar.getFullYear(), 
        preCalendar.getMonth(), 
        preCalendar.getDate(), 
        preCalendar.getDay());

    // 현재 날짜로 <Select> UI 렌더링
    setCurrentYearAndMonthSelectUI();

    // 기존 <tr> 제거
    removeCalendarTr();

    // 현재 날짜로 <tr> UI 렌더링
    addCalendarTr();

    // 일정들 출력
    fetchGetCurrentMonthPlans();
}

const setNextMonth = () => {
    console.log('setNextMonth()');

    let yearSelect = document.querySelector('select[name="p_year"]');
    let monthSelect = document.querySelector('select[name="p_month"]');

    if (yearSelect.value == 2030 && monthSelect.value == 12) {
        alert("2030년도 이후은 조회할수 없어요");
        return;
    }

    let temp_year = current_year;
    let temp_month = current_month + 1;

    let nextCalendar = new Date(temp_year, temp_month, 1);

    // 현재 날짜 새로 셋팅
    setCurrentCalendar(
        nextCalendar.getFullYear(), 
        nextCalendar.getMonth(), 
        nextCalendar.getDate(), 
        nextCalendar.getDay());

    // 현재 날짜로 <Select> UI 렌더링
    setCurrentYearAndMonthSelectUI();

    // 기존 <tr> 제거
    removeCalendarTr();

    // 현재 날짜로 <tr> UI 렌더링
    addCalendarTr();

    // 일정들 출력
    fetchGetCurrentMonthPlans();
    
}

const removeCalendarTr = () => {
    let tableBody = document.querySelector('#table_calendar tbody');
    tableBody.innerHTML = "";
}

const setMonthBySelectChanged = () => {
    console.log('setMonthBySelectChanged');

    let temp_year = document.querySelector('select[name="p_year"]').value;
    let temp_month = document.querySelector('select[name="p_month"]').value - 1;

    let selectedCalendar = new Date(temp_year, temp_month, 1);

    // 데이터
    setCurrentCalendar(
        selectedCalendar.getFullYear(),
        selectedCalendar.getMonth(),
        selectedCalendar.getDate(),
        selectedCalendar.getDay(),
    )

    // 기존 <tr> 제거
    removeCalendarTr();

    // 현재 날짜로 <tr> UI 렌더링
    addCalendarTr();

    // 일정들 출력
    fetchGetCurrentMonthPlans();
}

const showWritePlanView = (year, month, date) => {
    console.log(`showWritePlanView(${year},${month},${date})`);

    document.querySelector('#write_plan select[name="wp_year"]').value = year;
    document.querySelector('#write_plan select[name="wp_month"]').value = month;

    setSelectDateOptions(year, month, 'wp_date');

    document.querySelector('#write_plan select[name="wp_date"]').value = date;

    document.querySelector('#write_plan').style.display = 'block';

}

const setSelectDateOptions = (year, month, select_name) => {
    console.log(`setSelectDateOptions(${year},${month},${select_name})`);

    let last = new Date(year, month, 0);

    let selectElement = document.querySelector(`select[name="${select_name}"]`);

    for (let i = 1; i <= last.getDate(); i++) {
        let option = document.createElement('option');
        option.value = i;
        option.textContent = i;
        selectElement.appendChild(option);
    }

}

const hideWritePlanView = () => {
    console.log(`hideWritePlanView()`);

    document.querySelector("#write_plan input[name='p_title']").value = '';
    document.querySelector("#write_plan input[name='p_body']").value = '';
    document.querySelector("#write_plan input[name='p_file']").value = '';

    document.querySelector('#write_plan').style.display = 'none';

}

const showDetailPlanView = (plan) => {
    console.log(`showDetailPlanView()`);

    const showPlan = document.querySelector("#show_plan");
    showPlan.querySelector('select[name="dp_year"]').value = plan.year;
    showPlan.querySelector('select[name="dp_month"]').value = plan.month;

    setSelectDateOptions(plan.year, plan.month, "dp_date");
    showPlan.querySelector('select[name="dp_date"]').value = plan.date;

    showPlan.querySelector('input[name="p_title"]').value = plan.title;
    showPlan.querySelector('input[name="p_body"]').value = plan.body;

    // 이미지 데이터 설정 (plan.img_name) /planUploadImg
    let uploadImgURI = `/planUploadImg/${plan.owner_id}/${plan.img_name}`;
    showPlan.querySelector('img.plan_img').src = uploadImgURI;

    showPlan.querySelectorAll('input').forEach(input => {
        input.dataset.no = plan.no;
    });

    showPlan.style.display = "block";

}

const hideDetailPlanView = () => {
    console.log(`hideDetailPlanView()`);

    document.querySelector('#show_plan input[name="p_title"]').value = '';
    document.querySelector('#show_plan input[name="p_body"]').value = '';
    document.querySelector('#show_plan input[name="p_file"]').value = '';

    const showPlan = document.querySelector("#show_plan");
    showPlan.style.display = "none";

}
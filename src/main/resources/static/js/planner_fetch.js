
const fetchWritePlan = async (year, month, date, title, body, file) => {
    console.log(`fetchWritePlan(${year},${month},${date},${title},${body},${file})`);

    // POST
    // file type이 있다면 multipart까지 알아서 해줌
    let reqFormData = new FormData();
    reqFormData.append('year', year);
    reqFormData.append('month', month);
    reqFormData.append('date', date);
    reqFormData.append('title', title);
    reqFormData.append('body', body);
    reqFormData.append('file', file);

    try {
        console.log('test');
        let response = await fetch(
            '/planner/plan',
            {
                method: 'POST',
                body: reqFormData
            }
        );

        if (!response.ok) {
            throw new Error('통신 실패!!');
        }

        console.log("fetchWritePlan() COMMUNICATION SUCCESS!!");
        let data = await response.json();
        if (!data || data.result <= 0) {
            alert('일정 등록에 문제가 발생 했습니다.');
        } else {
            alert('일정이 정상적으로 등록 되었습니다.');

            // 캘린더 지우기
            removeCalendarTr();

            // 캘린더 새로 그리기
            addCalendarTr();

            // 이번달 나의 일정들을 가져와서 새로 그린 캘린더에 출력
            fetchGetCurrentMonthPlans();

        }

    } catch (e) {
        console.log("fetchWritePlan() COMMUNICATION FAIL!!");
        console.log("e: ", e);
        alert('일정 등록에 문제가 발생했습니다.')
    } finally {
        console.log("fetchWritePlan() COMMUNICATION COMPLETE!!");
        hideWritePlanView();
    }

}

const fetchGetCurrentMonthPlans = async () => {
    console.log("fetchGetCurrentMonthPlans");

    let reqData = {
        year: current_year,
        month: current_month + 1
    }

    try {
        let querySelector = new URLSearchParams(reqData).toString();

        let response = await fetch(
            `/planner/plans?${querySelector}`,
            {
                method: "GET",
                headers: {
                    'Content-Type': 'application/json; charset=utf-8',
                }
            }
        );

        if (!response.ok) {
            throw new Error('통신 실패!!');
        }

        console.log('통신 성공!!');
        let data = await response.json();
        let plans = data.plans;
        console.log('plans: ', plans);

        plans.forEach(dto => {
            let appendTag = `<li><a class="title" data-no="${dto.no}" href="#none">${dto.title}</a></li>`;         
            let targetElement = document.querySelector(`#date_${dto.date} ul.plan`);   

            if (targetElement) {
                targetElement.insertAdjacentHTML("beforebegin", appendTag);
            }


        });


    } catch (e) {
        console.log("[fetctGetCurrentMonthPlans()] e: ", e);
    }
    
}

const fetchGetPlan = async (no) => {
    console.log("fetchGetPlan");

    let reqData = new URLSearchParams({
        no : no
    });

    try {
        let response = await fetch (
            `/planner/plan?${reqData.toString()}`,
            {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json; charset=utf-8',
                }
            }
        );

        if (!response.ok) {
            throw new Error('COMMUNICATION ERROR');
        }

        let data = await response.json();
        console.log('data ------>', data);

        showDetailPlanView(data.plan);

    } catch (e) {
        console.log("[fetchGetPlan()] e: ", e);
    }

}

const fetchRemovePlan = async (no) => {
    console.log("fetchRemovePlan()");

    try {
        let response = await fetch (
            `/planner/plan/${no}`,
            {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json; charset=utf-8',
                }
            }
        );

        if (!response.ok) {
            throw new Error('COMMUNICATION ERROR');
        }

        let data = await response.json();
        if (data.result > 0) {
            alert('일정이 정상적으로 삭제 되었습니다.');

            removeCalendarTr();

            addCalendarTr();

            fetchGetCurrentMonthPlans();

        } else {
            alert('일정 삭제에 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.');
        }

    } catch (e) {
        console.log("[fetchRemovePlan()] e: ", e);
    } finally {
        hideDetailPlanView();
    }
}

const fetchModifyPlan = async (no, year, month, date, title, body, file) => {
    console.log("fetchModifyPlan()");

    // POST
    // file type이 있다면 multipart까지 알아서 해줌
    let reqFormData = new FormData();
    reqFormData.append('year', year);
    reqFormData.append('month', month);
    reqFormData.append('date', date);
    reqFormData.append('title', title);
    reqFormData.append('body', body);

    if (file != undefined) {
        reqFormData.append('file', file);
    }

    try {
        let response = await fetch (
            `/planner/plan/${no}`,
            {
                method: 'PUT',
                body: reqFormData
            }
        );

        if (!response.ok) {
            throw new Error('COMMUNICATION ERROR');
        }

        let data = await response.json();
        console.log("data =============>", data);
        if (data.result > 0) {
            alert('일정이 정상적으로 수정 되었습니다.');

            removeCalendarTr();

            addCalendarTr();

            fetchGetCurrentMonthPlans();
            
        } else {
            alert('일정 수정에 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.');
        }

    } catch (e) {
        console.log("[fetchModifyPlan()] e: ", e);
    } finally {
        hideDetailPlanView();
    }
}
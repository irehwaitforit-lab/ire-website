/*
 * Lily쌤 수업 영상 설정 파일
 * 새 영상을 추가할 때는 이 파일만 고치면 돼요.
 *
 * - endpoint : 시청 기록을 받는 구글 Apps Script 주소
 * - classes  : 학생이 고를 반 목록 (비워 두면 직접 입력)
 * - videos   : 영상 목록
 *     id          : 영상 구분용 짧은 이름 (영문·숫자, 주소에 쓰임 → ?v=unit01-basic)
 *     title       : 학생과 시트에 보이는 제목
 *     youtube     : 유튜브 영상 ID (youtu.be/여기부분)
 *     checkpoints : 영상을 멈추고 낼 확인 문제
 *         time    : 몇 초에 멈출지 (3분 20초 → 200)
 *         question: 문제
 *         sentence: (선택) 문제에 같이 보여 줄 영어 문장
 *         choices : 보기
 *         answer  : 정답 보기 번호 (첫 번째 보기가 0)
 *         hint    : 틀렸을 때 보여 줄 힌트
 */
window.LILY_CONFIG = {
  endpoint: "https://script.google.com/macros/s/AKfycby0Q9Z7sPn8ftSGWq8XjbRDrvIJcdPRkJ_EuF5hlrAg-aOzRz83RFfCq4CBeeEkUbsI/exec",
  classes: [],
  completePercent: 90,      // 이 % 이상 보고 문제를 다 풀면 '완료'
  pauseWhenHidden: true,    // 다른 탭·앱으로 가면 영상 자동 일시정지

  videos: [
    {
      id: "sample",
      title: "샘플 영상 (테스트용)",
      youtube: "M7lc1UVf-VE",
      checkpoints: [
        {
          time: 20,
          question: "이 문장의 진짜 주어는?",
          sentence: "The students who live near the school arrive early.",
          choices: ["the school", "The students", "who", "early"],
          answer: 1,
          hint: "who 뒤는 꾸며 주는 말이에요. 괄호 치고 다시 봐요!"
        },
        {
          time: 45,
          question: "빈칸에 알맞은 동사는?",
          sentence: "The box of old books ____ very heavy.",
          choices: ["are", "is"],
          answer: 1,
          hint: "of old books는 수식어! 주어는 The box예요."
        }
      ]
    }
  ]
};

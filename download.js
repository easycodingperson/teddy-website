// download.html 열기 방식
// - #get: 이 사이트의 [TEDDY 다운로드] 단추로 온 경우. 설치 파일을 바로 받고 단추는 '다시 다운로드'로.
// - #start 또는 ?from=update: TEDDY 프로그램의 업데이트 창에서 자동 다운로드가 안 되어 온 경우.
//   (1.2.1~1.2.3은 #start로, 그 뒤 버전은 ?from=update#start로 연다.) 단추를 'TEDDY 새 버전 받기'로 바꾸고
//   달라진 점을 먼저 보여 준다.
// 주소에서 표시를 지워, 새로고침이나 뒤로 가기로는 다시 받지 않게 한다.
const params = new URLSearchParams(location.search);
const fromUpdate = params.get("from") === "update" || location.hash === "#start";
const autoStart = fromUpdate || location.hash === "#get";
if (autoStart) {
  history.replaceState(history.state, "", location.pathname);
  const installer = document.getElementById("installer");
  const help = document.getElementById("download-help");
  // 평소에는 숨겨 둔 안내 줄을, 다운로드가 시작된 경우에만 보여 준다
  help.hidden = false;
  if (fromUpdate) {
    document.body.classList.add("from-update");
    // 업데이트 창에서 왔으면 달라진 점을 펼친 채로 보여 준다(평소에는 접혀 있다)
    document.getElementById("whatsnew-box").open = true;
    document.getElementById("guide-title").textContent = "TEDDY 새 버전 받기";
    document.title = "TEDDY 새 버전 받기";
    help.textContent = "새 버전 설치 파일을 받고 있어요. 다운로드가 시작되지 않으면 아래 단추를 눌러 주세요. 설치하면 기존 일정과 설정은 그대로 이어져요.";
    installer.textContent = "TEDDY 새 버전 받기";
  } else {
    help.textContent = "브라우저의 다운로드 목록을 확인해 주세요. 파일이 보이지 않으면 아래 버튼으로 다시 받을 수 있어요.";
    installer.textContent = "TEDDY 다시 다운로드";
  }

  // Keep the guide in this tab while the release server returns the attachment.
  const transfer = document.createElement("iframe");
  transfer.hidden = true;
  transfer.title = "TEDDY 설치 파일 다운로드";
  transfer.src = installer.href;
  document.body.append(transfer);
}

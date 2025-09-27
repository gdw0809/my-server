// index.js
import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 3000;

// 테스트 엔드포인트
app.get("/", (req, res) => {
  res.send("서버가 잘 실행되고 있어요 ✅");
});

// Ntfy로 푸시 알림 보내기
app.get("/notify", async (req, res) => {
  const topic = "myreservationtest"; // 원하는 채널 이름 (영문/숫자)
  const message = "🚨 빈자리 알림 테스트!";

  try {
    await fetch(`https://ntfy.sh/${topic}`, {
      method: "POST",
      body: message,
    });
    res.send("iPhone으로 알림을 보냈습니다 ✅");
  } catch (error) {
    console.error(error);
    res.status(500).send("알림 보내기 실패 ❌");
  }
});

app.listen(PORT, () => {
  console.log(`✅ 서버 실행 중: http://localhost:${PORT}`);
});

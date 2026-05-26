<script setup lang="ts">
defineProps<{
  active: boolean
  dark?: boolean
}>()

const tools = [
  { name: 'Figma', mark: 'F', className: 'figma' },
  { name: 'Photoshop', mark: 'Ps', className: 'photoshop' },
  { name: 'Illustrator', mark: 'Ai', className: 'illustrator' },
  { name: 'Framer', mark: 'F', className: 'framer' },
  { name: 'Notion', mark: 'N', className: 'notion' },
  { name: 'After Effects', mark: 'Ae', className: 'ae' }
]

const fields = [
  { label: 'UI 设计', icon: 'pen' },
  { label: 'UX 体验', icon: 'user' },
  { label: '品牌视觉', icon: 'diamond' },
  { label: '网页设计', icon: 'screen' }
]

const contacts = [
  { label: '邮箱：', value: 'liushuai.design@email.com', icon: 'mail' },
  { label: '微信：', value: 'LS-Design', icon: 'chat' },
  { label: '城市：', value: '蒙特利尔', icon: 'pin' }
]
</script>

<template>
  <section class="seventh-page" :class="{ 'is-active': active, 'is-dark-theme': dark }" aria-labelledby="seventh-title">
    <h2 id="seventh-title" class="sr-only">个人介绍信息卡片</h2>

    <div class="profile-board">
      <article class="intro-card board-card" style="--card-order: 0">
        <p class="hello">你好，我是 <span class="crown" aria-hidden="true"></span></p>
        <h3>刘帅</h3>
        <strong>品牌 / UIUX 设计师</strong>
        <span class="orange-stroke" aria-hidden="true"></span>
        <p class="summary">专注于品牌视觉、产品界面与体验设计，擅长把复杂信息转化为清晰、友好且有记忆点的视觉表达。</p>
      </article>

      <article class="portrait-card board-card" style="--card-order: 1" aria-label="设计师头像插画">
        <div class="portrait-figure" aria-hidden="true">
          <span class="hair hair-a"></span>
          <span class="hair hair-b"></span>
          <span class="head"></span>
          <span class="ear"></span>
          <span class="neck"></span>
          <span class="glasses left"></span>
          <span class="glasses right"></span>
          <span class="bridge"></span>
          <span class="eye eye-left"></span>
          <span class="eye eye-right"></span>
          <span class="nose"></span>
          <span class="mouth"></span>
          <span class="shirt"></span>
          <span class="jacket"></span>
          <span class="jacket-fold"></span>
        </div>
      </article>

      <article class="statement-card board-card" style="--card-order: 2">
        <span class="star-mark" aria-hidden="true"></span>
        <p>让设计<br />更有表达力</p>
        <span class="statement-line" aria-hidden="true"></span>
      </article>

      <article class="tools-card board-card" style="--card-order: 3">
        <h3>工具箱</h3>
        <div class="tool-grid">
          <div v-for="tool in tools" :key="tool.name" class="tool-item">
            <span class="tool-logo" :class="tool.className">{{ tool.mark }}</span>
            <small>{{ tool.name }}</small>
          </div>
        </div>
      </article>

      <article class="fields-card board-card" style="--card-order: 4">
        <h3>所在领域</h3>
        <ul>
          <li v-for="field in fields" :key="field.label">
            <span class="line-icon" :class="field.icon" aria-hidden="true"></span>
            <span>{{ field.label }}</span>
          </li>
        </ul>
      </article>

      <article class="years-card board-card" style="--card-order: 5">
        <h3>工作年限</h3>
        <div><strong>6+</strong><span>年</span></div>
        <span class="chart-line" aria-hidden="true"></span>
        <span class="arrow-line" aria-hidden="true"></span>
        <span class="bar b1" aria-hidden="true"></span>
        <span class="bar b2" aria-hidden="true"></span>
        <span class="bar b3" aria-hidden="true"></span>
        <span class="bar b4" aria-hidden="true"></span>
        <span class="bar b5" aria-hidden="true"></span>
      </article>

      <article class="contact-card board-card" style="--card-order: 6">
        <h3>联系方式</h3>
        <ul>
          <li v-for="contact in contacts" :key="contact.label">
            <span class="contact-icon" :class="contact.icon" aria-hidden="true"></span>
            <p><span>{{ contact.label }}</span>{{ contact.value }}</p>
          </li>
        </ul>
      </article>

      <article class="project-card board-card" style="--card-order: 7">
        <span class="orbital" aria-hidden="true"></span>
        <p>可接品牌视觉、官网设计<br />与产品界面项目</p>
        <span class="small-wave" aria-hidden="true"></span>
      </article>

      <article class="nickname-card board-card" style="--card-order: 8">
        <p>你也可以叫我</p>
        <strong>阿帅</strong>
        <span class="signature" aria-hidden="true"></span>
      </article>
    </div>
  </section>
</template>

<style scoped>
.seventh-page {
  position: absolute;
  inset: 94px 0 0;
  z-index: 12;
  overflow: hidden;
  background:
    linear-gradient(90deg, rgba(0, 0, 0, 0.025) 1px, transparent 1px),
    linear-gradient(rgba(0, 0, 0, 0.018) 1px, transparent 1px),
    #f7f3ed;
  background-size: 72px 72px;
  color: #0c0d11;
  opacity: 0;
  pointer-events: none;
  transition: opacity 320ms linear, background-color 220ms ease, color 220ms ease;
}

.seventh-page.is-dark-theme {
  background:
    linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
    linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    #111114;
  color: #f7f3ed;
}

.seventh-page.is-active {
  opacity: 1;
  pointer-events: auto;
}

.profile-board {
  display: grid;
  width: min(100% - 54px, 1840px);
  height: min(872px, calc(100vh - 132px));
  min-height: 0;
  margin: 22px auto 0;
  grid-template-columns: 1.22fr 1.08fr 0.98fr 1.08fr;
  grid-template-rows: 1.45fr 0.9fr 0.55fr;
  gap: 16px;
}

.board-card {
  position: relative;
  overflow: hidden;
  border-radius: 24px;
  box-shadow: 0 26px 70px rgba(20, 22, 28, 0.08);
  opacity: 0;
  transform: translate3d(0, 46px, 0) scale(0.975);
  will-change: transform, opacity;
}

.is-active .board-card {
  animation: seventh-card-in 760ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  animation-delay: calc(120ms + var(--card-order) * 72ms);
}

.intro-card {
  padding: clamp(34px, 4.2vw, 64px);
  background: rgba(255, 255, 255, 0.82);
  color: #0c0d11;
}

.seventh-page.is-dark-theme :where(.intro-card, .tools-card, .fields-card, .contact-card, .nickname-card) {
  background: rgba(255, 255, 255, 0.1);
  color: #f7f3ed;
}

.seventh-page.is-dark-theme :where(.summary, .tool-item small, .contact-card p, .nickname-card p) {
  color: rgba(247, 243, 237, 0.76);
}

.hello {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 20px;
  font-size: clamp(22px, 1.6vw, 32px);
  font-weight: 900;
}

.crown {
  position: relative;
  width: 35px;
  height: 25px;
}

.crown::before,
.crown::after {
  position: absolute;
  content: "";
}

.crown::before {
  inset: 7px 2px 3px;
  border: 3px solid #ff9900;
  border-top: 0;
  transform: skewX(-12deg);
}

.crown::after {
  left: 1px;
  top: 0;
  width: 31px;
  height: 20px;
  background: linear-gradient(135deg, transparent 0 38%, #ff9900 39% 45%, transparent 46%),
    linear-gradient(45deg, transparent 0 38%, #ff9900 39% 45%, transparent 46%),
    linear-gradient(115deg, transparent 0 37%, #ff9900 38% 45%, transparent 46%);
}

.intro-card h3 {
  margin: 0;
  font-size: clamp(76px, 7.2vw, 142px);
  font-weight: 950;
  letter-spacing: 0;
  line-height: 0.92;
}

.intro-card strong {
  display: block;
  margin-top: 26px;
  font-size: clamp(24px, 1.8vw, 36px);
  line-height: 1.1;
}

.orange-stroke {
  display: block;
  width: 58px;
  height: 4px;
  margin: 22px 0;
  border-radius: 999px;
  background: #ff6b12;
  transform: rotate(-3deg);
}

.summary {
  max-width: 465px;
  margin: 0;
  color: #4c4d52;
  font-size: clamp(16px, 1vw, 22px);
  font-weight: 700;
  line-height: 1.65;
  text-align: left;
}

.portrait-card {
  background: linear-gradient(145deg, #b9a9ff, #dfd5ff 58%, #a99ef4);
}

.portrait-figure {
  position: absolute;
  left: 50%;
  bottom: -6px;
  width: min(86%, 430px);
  height: 92%;
  transform: translateX(-50%);
}

.portrait-figure span {
  position: absolute;
  display: block;
}

.head {
  left: 36%;
  top: 18%;
  width: 34%;
  height: 31%;
  border-radius: 46% 44% 50% 48%;
  background: #f3c3a4;
  box-shadow: inset -16px -20px 0 rgba(178, 88, 58, 0.16);
}

.ear {
  left: 66%;
  top: 33%;
  width: 9%;
  height: 12%;
  border-radius: 50%;
  background: #e8aa8e;
}

.neck {
  left: 47%;
  top: 46%;
  width: 14%;
  height: 22%;
  background: #e8ad8e;
  clip-path: polygon(15% 0, 95% 0, 76% 100%, 0 100%);
}

.hair {
  z-index: 2;
  background: #07080b;
}

.hair-a {
  left: 28%;
  top: 7%;
  width: 45%;
  height: 23%;
  border-radius: 50% 56% 38% 52%;
  transform: rotate(-13deg);
  box-shadow: 28px 12px 0 #0c0d13, -8px 25px 0 #08090d;
}

.hair-b {
  left: 30%;
  top: 19%;
  width: 20%;
  height: 20%;
  border-radius: 66% 18% 58% 28%;
  transform: rotate(28deg);
}

.glasses {
  z-index: 4;
  top: 31%;
  width: 17%;
  height: 10%;
  border: 3px solid #171717;
  border-radius: 50%;
}

.glasses.left {
  left: 39%;
}

.glasses.right {
  left: 55%;
}

.bridge {
  z-index: 5;
  left: 53.5%;
  top: 35%;
  width: 5%;
  height: 3px;
  background: #171717;
}

.eye {
  z-index: 5;
  top: 35%;
  width: 2.5%;
  height: 2.5%;
  border-radius: 50%;
  background: #171717;
}

.eye-left { left: 46%; }
.eye-right { left: 62%; }

.nose {
  z-index: 4;
  left: 57%;
  top: 37%;
  width: 8%;
  height: 12%;
  border-right: 3px solid #b56b53;
  border-bottom: 2px solid #b56b53;
  border-radius: 0 0 12px;
  transform: rotate(8deg);
}

.mouth {
  z-index: 4;
  left: 56%;
  top: 49%;
  width: 12%;
  height: 6px;
  border-bottom: 3px solid #9b4538;
  border-radius: 50%;
}

.shirt {
  left: 31%;
  bottom: 0;
  width: 38%;
  height: 43%;
  background: #f5ede3;
  clip-path: polygon(20% 0, 70% 0, 98% 100%, 0 100%);
}

.jacket {
  left: 13%;
  bottom: 0;
  width: 74%;
  height: 48%;
  border-radius: 58px 58px 0 0;
  background: #111115;
  clip-path: polygon(0 18%, 37% 0, 54% 100%, 0 100%, 0 18%, 63% 0, 100% 18%, 100% 100%, 50% 100%);
}

.jacket-fold {
  left: 35%;
  bottom: 0;
  width: 22%;
  height: 46%;
  border-left: 5px solid rgba(255, 255, 255, 0.08);
  transform: skewX(-12deg);
}

.statement-card {
  display: grid;
  place-items: center start;
  padding: clamp(42px, 5vw, 76px);
  background:
    radial-gradient(circle at 76% 18%, rgba(25, 106, 255, 0.65), transparent 0 22%),
    linear-gradient(145deg, #043ee4, #001bba);
  color: #fff;
}

.statement-card p {
  margin: 0;
  font-size: clamp(58px, 5.6vw, 116px);
  font-weight: 950;
  line-height: 1.28;
  text-align: left;
}

.star-mark,
.statement-line,
.small-wave,
.signature {
  position: absolute;
  pointer-events: none;
}

.star-mark {
  right: 70px;
  top: 72px;
  width: 70px;
  height: 70px;
}

.star-mark::before,
.star-mark::after {
  position: absolute;
  left: 7px;
  top: 31px;
  width: 58px;
  height: 5px;
  border-radius: 999px;
  background: #ffc228;
  content: "";
}

.star-mark::after {
  transform: rotate(84deg);
}

.star-mark::before {
  transform: rotate(-10deg);
  box-shadow: 0 0 0 2px transparent;
}

.statement-line {
  left: 13%;
  bottom: 16%;
  width: 58%;
  height: 38px;
  border-top: 8px solid #ffc228;
  border-radius: 50%;
  transform: rotate(-5deg);
}

.tools-card {
  grid-row: span 2;
  padding: 34px 40px;
  background: radial-gradient(circle at 80% 14%, rgba(50, 68, 94, 0.5), transparent 0 26%), #080b10;
  color: #fff;
}

.tools-card h3,
.fields-card h3,
.years-card h3,
.contact-card h3 {
  margin: 0 0 28px;
  font-size: clamp(19px, 1.3vw, 28px);
  font-weight: 850;
  text-align: left;
}

.tool-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(24px, 3vh, 54px) 22px;
}

.tool-item {
  display: grid;
  justify-items: center;
  gap: 12px;
  font-size: 15px;
  font-weight: 750;
}

.tool-logo {
  display: grid;
  width: clamp(72px, 5.6vw, 96px);
  aspect-ratio: 1;
  place-items: center;
  border-radius: 17px;
  background: #fff;
  color: #111;
  font-size: clamp(30px, 2.8vw, 50px);
  font-weight: 950;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
}

.tool-logo.figma {
  background:
    radial-gradient(circle at 38% 28%, #ff695a 0 12%, transparent 13%),
    radial-gradient(circle at 62% 28%, #ff7f45 0 12%, transparent 13%),
    radial-gradient(circle at 38% 50%, #a263ff 0 12%, transparent 13%),
    radial-gradient(circle at 62% 50%, #16b7ff 0 12%, transparent 13%),
    radial-gradient(circle at 38% 72%, #25c982 0 12%, transparent 13%),
    #fff;
  color: transparent;
}

.tool-logo.photoshop {
  border: 2px solid #00a7ff;
  background: #061827;
  color: #1fb8ff;
}

.tool-logo.illustrator {
  border: 2px solid #f69c16;
  background: #241000;
  color: #ff9f1a;
}

.tool-logo.framer {
  background: linear-gradient(#08a6ff 0 30%, #fff 30% 34%, #0b73ff 34% 66%, #fff 66% 70%, #0b73ff 70%);
  color: transparent;
}

.tool-logo.notion {
  border: 2px solid #111;
  color: #111;
  font-family: Georgia, serif;
}

.tool-logo.ae {
  border: 2px solid #815cff;
  background: #120a31;
  color: #b79cff;
}

.fields-card {
  grid-row: span 2;
  padding: 34px 38px;
  background: linear-gradient(145deg, #0eb09b, #028777);
  color: #fff;
}

.fields-card ul,
.contact-card ul {
  padding: 0;
  margin: 0;
  list-style: none;
}

.fields-card li {
  display: grid;
  grid-template-columns: 50px 1fr;
  align-items: center;
  min-height: 70px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.28);
  font-size: clamp(18px, 1.2vw, 24px);
  font-weight: 850;
}

.line-icon {
  position: relative;
  width: 34px;
  height: 34px;
}

.line-icon::before,
.line-icon::after {
  position: absolute;
  content: "";
}

.line-icon.pen::before {
  left: 9px;
  top: 2px;
  width: 9px;
  height: 30px;
  border: 2px solid currentColor;
  transform: rotate(42deg);
}

.line-icon.pen::after {
  left: 3px;
  bottom: 0;
  width: 30px;
  border-bottom: 2px solid currentColor;
}

.line-icon.user::before {
  left: 7px;
  top: 3px;
  width: 18px;
  height: 18px;
  border: 2px solid currentColor;
  border-radius: 50%;
}

.line-icon.user::after {
  left: 3px;
  bottom: 0;
  width: 28px;
  height: 18px;
  border: 2px solid currentColor;
  border-radius: 18px 18px 0 0;
}

.line-icon.diamond::before {
  inset: 4px;
  border: 2px solid currentColor;
  transform: rotate(45deg);
}

.line-icon.screen::before {
  inset: 5px 2px 10px;
  border: 2px solid currentColor;
  border-radius: 4px;
}

.line-icon.screen::after {
  left: 9px;
  bottom: 3px;
  width: 16px;
  height: 8px;
  border-left: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
}

.years-card {
  padding: 34px 48px;
  background: linear-gradient(145deg, #ff5519, #ff2f12);
  color: #fff;
}

.years-card div {
  display: flex;
  align-items: end;
  gap: 16px;
}

.years-card strong {
  font-size: clamp(82px, 7vw, 134px);
  font-weight: 950;
  line-height: 0.8;
}

.years-card span {
  font-size: clamp(22px, 1.8vw, 34px);
  font-weight: 900;
}

.chart-line {
  position: absolute;
  left: 12%;
  right: 20%;
  bottom: 16%;
  height: 70px;
  border-bottom: 4px solid #ffc12d;
  border-radius: 0 0 54% 42%;
  transform: skewX(-15deg) rotate(-11deg);
}

.arrow-line {
  position: absolute;
  right: 9%;
  top: 25%;
  width: 98px;
  height: 98px;
  border-right: 6px solid #ffc12d;
  border-top: 6px solid #ffc12d;
  transform: rotate(44deg);
}

.bar {
  position: absolute;
  bottom: 10%;
  width: 24px;
  background: rgba(255, 175, 72, 0.32);
}

.b1 { right: 31%; height: 38px; }
.b2 { right: 25%; height: 58px; }
.b3 { right: 19%; height: 86px; }
.b4 { right: 13%; height: 118px; }
.b5 { right: 7%; height: 156px; }

.contact-card {
  padding: 34px 38px;
  background: linear-gradient(145deg, #ffd735, #f8ad20);
  color: #14120a;
}

.contact-card li {
  display: grid;
  grid-template-columns: 46px 1fr;
  align-items: center;
  min-height: 62px;
  border-bottom: 1px solid rgba(80, 56, 0, 0.13);
}

.contact-card p {
  margin: 0;
  font-size: clamp(14px, 0.95vw, 20px);
  font-weight: 850;
  text-align: left;
  overflow-wrap: anywhere;
}

.contact-card p span {
  margin-right: 12px;
}

.contact-icon {
  position: relative;
  width: 31px;
  height: 31px;
}

.contact-icon::before,
.contact-icon::after {
  position: absolute;
  content: "";
}

.contact-icon.mail::before {
  inset: 5px 1px;
  border: 2px solid currentColor;
  border-radius: 4px;
}

.contact-icon.mail::after {
  left: 4px;
  top: 9px;
  width: 22px;
  height: 13px;
  border-left: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: rotate(-45deg);
}

.contact-icon.chat::before {
  left: 2px;
  top: 6px;
  width: 20px;
  height: 16px;
  border: 2px solid currentColor;
  border-radius: 50%;
}

.contact-icon.chat::after {
  right: 1px;
  bottom: 4px;
  width: 18px;
  height: 14px;
  border: 2px solid currentColor;
  border-radius: 50%;
}

.contact-icon.pin::before {
  left: 5px;
  top: 1px;
  width: 21px;
  height: 26px;
  border: 2px solid currentColor;
  border-radius: 50% 50% 50% 4px;
  transform: rotate(-45deg);
}

.contact-icon.pin::after {
  left: 13px;
  top: 9px;
  width: 6px;
  height: 6px;
  border: 2px solid currentColor;
  border-radius: 50%;
}

.project-card {
  display: flex;
  align-items: center;
  gap: 28px;
  padding: 28px 56px;
  background: linear-gradient(145deg, #4625c9, #3027a4);
  color: #fff;
}

.project-card p {
  margin: 0;
  font-size: clamp(20px, 1.55vw, 32px);
  font-weight: 900;
  line-height: 1.45;
  text-align: left;
}

.orbital {
  position: relative;
  width: 70px;
  height: 70px;
  flex: 0 0 auto;
  border: 3px solid #fff;
  border-radius: 50%;
  transform: rotate(-38deg);
}

.orbital::before,
.orbital::after {
  position: absolute;
  content: "";
}

.orbital::before {
  left: 28px;
  top: -18px;
  width: 9px;
  height: 105px;
  border-radius: 999px;
  background: #fff;
}

.orbital::after {
  left: -12px;
  bottom: 2px;
  width: 80px;
  border-bottom: 2px solid rgba(255, 255, 255, 0.82);
}

.small-wave {
  right: 54px;
  bottom: 22px;
  width: 114px;
  height: 26px;
  border-top: 4px solid #fff;
  border-radius: 50%;
  transform: rotate(-14deg);
}

.nickname-card {
  display: grid;
  align-content: center;
  padding: 34px 46px;
  background: linear-gradient(145deg, #f14526, #eb321d);
  color: #fff;
}

.nickname-card p {
  margin: 0;
  font-size: clamp(20px, 1.4vw, 28px);
  font-weight: 900;
  text-align: left;
}

.nickname-card strong {
  margin-top: 4px;
  font-size: clamp(44px, 3.6vw, 74px);
  line-height: 1;
  text-align: left;
}

.signature {
  right: 46px;
  top: 50%;
  width: 230px;
  height: 64px;
  border-top: 4px solid #171717;
  border-radius: 50%;
  transform: rotate(-11deg);
}

.signature::before,
.signature::after {
  position: absolute;
  content: "";
}

.signature::before {
  left: 36px;
  top: -5px;
  width: 108px;
  height: 36px;
  border-top: 4px solid #171717;
  border-radius: 50%;
  transform: rotate(16deg);
}

.signature::after {
  right: 8px;
  top: -1px;
  width: 86px;
  height: 28px;
  border-top: 4px solid #171717;
  border-radius: 50%;
  transform: rotate(22deg);
}

.intro-card { grid-column: 1; grid-row: 1; }
.portrait-card { grid-column: 2; grid-row: 1; }
.statement-card { grid-column: 3 / 5; grid-row: 1; }
.tools-card { grid-column: 1; grid-row: 2 / 4; }
.fields-card { grid-column: 2; grid-row: 2 / 4; }
.years-card { grid-column: 3; grid-row: 2; }
.contact-card { grid-column: 4; grid-row: 2; }
.project-card { grid-column: 3; grid-row: 3; }
.nickname-card { grid-column: 4; grid-row: 3; }

@keyframes seventh-card-in {
  0% {
    opacity: 0;
    transform: translate3d(0, 46px, 0) scale(0.975);
  }
  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
}

@media (width <= 1180px) {
  .profile-board {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: auto;
    height: calc(100vh - 116px);
    min-height: 0;
    overflow: auto;
    padding-bottom: 28px;
  }

  .intro-card,
  .portrait-card,
  .statement-card,
  .tools-card,
  .fields-card,
  .years-card,
  .contact-card,
  .project-card,
  .nickname-card {
    grid-column: auto;
    grid-row: auto;
    min-height: 260px;
  }

  .statement-card {
    grid-column: span 2;
  }

  .tools-card,
  .fields-card {
    min-height: 430px;
  }
}

@media (height <= 760px) and (width > 1180px) {
  .profile-board {
    height: calc(100vh - 126px);
    margin-top: 18px;
    gap: 14px;
    grid-template-rows: 1.36fr 0.84fr 0.52fr;
  }

  .intro-card {
    padding: 26px 42px;
  }

  .hello {
    margin-bottom: 12px;
    font-size: 21px;
  }

  .intro-card h3 {
    font-size: clamp(64px, 5.4vw, 82px);
  }

  .intro-card strong {
    margin-top: 12px;
    font-size: 21px;
  }

  .orange-stroke {
    margin: 13px 0;
  }

  .summary {
    display: -webkit-box;
    overflow: hidden;
    font-size: 14px;
    line-height: 1.36;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
  }

  .statement-card {
    padding: 40px 54px;
  }

  .statement-card p {
    font-size: clamp(58px, 5vw, 86px);
    line-height: 1.18;
  }

  .tools-card,
  .fields-card,
  .years-card,
  .contact-card,
  .project-card,
  .nickname-card {
    padding: 26px 34px;
  }

  .tools-card h3,
  .fields-card h3,
  .years-card h3,
  .contact-card h3 {
    margin-bottom: 18px;
    font-size: 21px;
  }

  .tool-grid {
    gap: 24px 16px;
  }

  .tool-logo {
    width: 64px;
    font-size: 31px;
  }

  .tool-item {
    gap: 8px;
    font-size: 13px;
  }

  .fields-card li {
    min-height: 54px;
    grid-template-columns: 42px 1fr;
    font-size: 19px;
  }

  .years-card strong {
    font-size: 82px;
  }

  .contact-card li {
    min-height: 49px;
    grid-template-columns: 38px 1fr;
  }

  .contact-card p {
    font-size: 13px;
  }

  .project-card {
    gap: 14px;
  }

  .project-card p {
    font-size: 18px;
  }

  .orbital {
    width: 48px;
    height: 48px;
  }

  .orbital::before {
    left: 20px;
    top: -12px;
    height: 72px;
  }

  .orbital::after {
    left: -8px;
    width: 60px;
  }

  .nickname-card strong {
    font-size: 48px;
  }

  .signature {
    width: 160px;
    right: 28px;
  }
}

@media (width <= 720px) {
  .seventh-page {
    top: 78px;
  }

  .profile-board {
    width: min(100% - 24px, 520px);
    grid-template-columns: 1fr;
    margin-top: 12px;
    gap: 12px;
  }

  .statement-card {
    grid-column: auto;
  }

  .board-card {
    border-radius: 18px;
  }

  .intro-card,
  .statement-card,
  .tools-card,
  .fields-card,
  .years-card,
  .contact-card,
  .project-card,
  .nickname-card {
    padding: 26px;
  }

  .portrait-card {
    min-height: 380px;
  }

  .tool-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .project-card {
    padding-left: 28px;
  }

  .signature {
    width: 150px;
    right: 22px;
  }
}
</style>

---
layout: default
title: "수원 약손한의원 | 우만동 한의원 진료·건강정보"
description: "목·어깨·허리 통증, 소화불편, 수면·스트레스 등 일상의 불편을 상담하는 수원 우만동 약손한의원. 진료 과정과 방문 전 준비사항을 확인하세요."
image: /assets/img/og-yakson.png
---

<style>
  .clinic-cards{
    grid-template-columns:repeat(3,minmax(0,1fr));
  }
  .clinic-cards .card{
    position:relative;
    min-height:250px;
    display:flex;
    flex-direction:column;
  }
  .clinic-cards .card-link{
    margin-top:auto;
  }
  .clinic-cards .featured-clinic{
    grid-column:span 2;
  }
  @media (max-width:900px){
    .clinic-cards{
      grid-template-columns:repeat(2,minmax(0,1fr));
    }
    .clinic-cards .featured-clinic{
      grid-column:span 1;
    }
  }
  @media (max-width:640px){
    .clinic-cards{
      grid-template-columns:1fr;
    }
  }
</style>

<section class="hero home-hero" aria-labelledby="home-title">
  <div class="container hero-inner">
    <div class="home-hero-copy">
      <span class="eyebrow">수원 팔달구 우만동 · 2017년 개원</span>
      <h1 id="home-title">몸의 불편함,<br><em>맥과 생활을 함께 살핍니다.</em></h1>
      <p class="lead">목·어깨·허리 통증, 소화불편, 수면·스트레스까지. 환자분의 이야기를 듣고 맥진과 문진을 통해 진료 방향을 안내합니다.</p>
      <div class="home-check-heading"><strong>증상별 5문항 체크</strong><span>나의 불편 정리하기</span></div>
      <div class="home-quick-topics home-check-topics" aria-label="증상별 체크 바로가기">
        {% for topic in site.data.symptom_guides %}
        <a class="check-tile tone-{{ topic.color | escape }}" href="{{ '/symptom-check/' | append: topic.key | append: '/' | relative_url }}"><span><strong>{{ topic.short | escape }}</strong><small>{% if topic.key == 'fatigue' %}내 피로도 점수 확인 · 5문항{% else %}증상 체크{% endif %}</small></span><span aria-hidden="true">→</span></a>
        {% endfor %}
      </div>
    </div>
    <a class="home-doctor" href="{{ '/about/' | relative_url }}">
      <img src="{{ '/assets/img/director.jpg' | relative_url }}" alt="강민정 약손한의원 대표원장" fetchpriority="high">
      <div class="home-doctor-copy">
        <small>약손한의원 대표원장</small>
        <strong>강민정 원장</strong>
        <span>맥진과 진료철학 알아보기 →</span>
      </div>
    </a>
  </div>
</section>

<div class="quick-strip">
  <div class="container quick-grid">
    <a href="{{ site.data.clinic.phone_uri }}"><small>전화 문의</small><strong>{{ site.data.clinic.phone }}</strong></a>
    <a href="{{ '/location/' | relative_url }}"><small>주소</small><strong>수원 팔달구 세지로 393</strong></a>
    <a href="{{ '/clinic/' | relative_url }}"><small>평일 진료</small><strong>{{ site.data.clinic.hours.weekday }}</strong></a>
    <a href="{{ '/articles/' | relative_url }}"><small>건강정보</small><strong>증상별 글 모아보기</strong></a>
  </div>
</div>


<section class="home-check-promo" aria-labelledby="home-check-title">
  <div class="container home-check-inner">
    <div><span class="home-check-kicker">어떤 분야인지 모르겠다면</span><h2 id="home-check-title">내원 전 공통 증상 정리</h2><p>간단한 3문항으로 불편한 증상을 정리하고 관련 진료 안내를 확인하세요.</p></div>
    <a class="button home-check-button" href="{{ '/symptom-check/' | relative_url }}">내 증상 정리하기 <span aria-hidden="true">→</span></a>
  </div>
</section>

<section class="section clinic-guide" id="symptom-finder" aria-labelledby="clinic-guide-title">
  <div class="container">
    <div class="section-head">
      <div>
        <span class="eyebrow">CLINIC</span>
        <h2 id="clinic-guide-title">내 증상에 맞는 진료 찾기</h2>
      </div>
      <p>불편한 증상이나 관심 있는 진료 분야를 선택하세요.</p>
    </div>

    <div class="symptom-search" hidden data-symptom-search>
      <label for="symptom-query">증상으로 진료 분야 찾기</label>
      <div class="symptom-search-row"><input id="symptom-query" type="search" placeholder="예: 허리, 소화, 비염" autocomplete="off"><button type="button" id="symptom-clear">초기화</button></div>
      <p class="symptom-search-status" id="symptom-status" aria-live="polite">전체 12개 진료 분야</p>
    </div>
    <div class="cards clinic-cards symptom-cards" id="symptom-cards">
      <a class="card symptom-card" href="{{ '/clinic/pain/' | relative_url }}" data-keywords="허리 어깨 목 무릎 관절 발바닥 통증"><h3>통증 클리닉</h3><p>목·어깨·허리·무릎 등 일상에서 반복되는 근골격계 통증과 불편을 상담합니다.</p><span class="card-link">자세히 보기 <span aria-hidden="true">→</span></span></a>

      <a class="card symptom-card" href="{{ '/clinic/traffic-accident/' | relative_url }}" data-keywords="교통사고 사고 후 통증"><h3>교통사고 클리닉</h3><p>사고 이후 나타나는 목·허리 통증, 뻐근함과 여러 불편을 살펴봅니다.</p><span class="card-link">자세히 보기 <span aria-hidden="true">→</span></span></a>

      <a class="card symptom-card" href="{{ '/clinic/women/' | relative_url }}" data-keywords="생리통 갱년기 월경 여성"><h3>여성 클리닉</h3><p>생리 주기와 컨디션 변화, 갱년기 등 여성 건강과 관련된 불편을 상담합니다.</p><span class="card-link">자세히 보기 <span aria-hidden="true">→</span></span></a>

      <a class="card symptom-card" href="{{ '/clinic/postpartum/' | relative_url }}" data-keywords="산후 출산 몸조리"><h3>산후 클리닉</h3><p>출산 후 회복 과정에서 나타나는 피로감과 컨디션 변화를 함께 살펴봅니다.</p><span class="card-link">자세히 보기 <span aria-hidden="true">→</span></span></a>

      <a class="card symptom-card" href="{{ '/clinic/digestive/' | relative_url }}" data-keywords="소화불량 속쓰림 더부룩 배 복통 배변"><h3>소화기 클리닉</h3><p>더부룩함, 명치 답답함, 복부 불편 등 반복되는 소화기 증상을 살펴봅니다.</p><span class="card-link">자세히 보기 <span aria-hidden="true">→</span></span></a>

      <a class="card symptom-card" href="{{ '/clinic/rhinitis-respiratory/' | relative_url }}" data-keywords="비염 코막힘 콧물 잔기침 감기 후비루"><h3>비염·호흡기 클리닉</h3><p>만성기침, 감기 후 잔기침, 후비루·비염처럼 오래 반복되는 호흡기 불편을 살펴봅니다.</p><span class="card-link">자세히 보기 <span aria-hidden="true">→</span></span></a>

      <a class="card symptom-card" href="{{ '/clinic/children/' | relative_url }}" data-keywords="성장 키 소아 어린이 사춘기"><h3>소아·성장 클리닉</h3><p>급성장기를 앞둔 초등 고학년, 운동하는 아이의 성장·체력과 여자아이의 빠른 사춘기 변화를 함께 살펴봅니다.</p><span class="card-link">자세히 보기 <span aria-hidden="true">→</span></span></a>

      <a class="card symptom-card" href="{{ '/clinic/tonic/' | relative_url }}" data-keywords="보약 피로 체력 손발 시림 열감"><h3>보약·체력회복 클리닉</h3><p>쉽게 지치는 피로감과 회복 저하, 손발이나 신체 일부의 시림·열감 등을 생활상태와 함께 살펴봅니다.</p><span class="card-link">자세히 보기 <span aria-hidden="true">→</span></span></a>

      <a class="card symptom-card" href="{{ '/clinic/sleep-stress/' | relative_url }}" data-keywords="자율신경 불면 수면 두근거림 스트레스 긴장"><h3>수면·스트레스 관리 클리닉</h3><p>불면, 두근거림, 가슴 답답함, 긴장과 스트레스로 반복되는 불편을 수면과 생활상태와 함께 살펴봅니다.</p><span class="card-link">자세히 보기 <span aria-hidden="true">→</span></span></a>

      <a class="card symptom-card" href="{{ '/clinic/gongjindan-gyeongokgo/' | relative_url }}" data-keywords="공진단 경옥고 체력 보약"><h3>공진단·경옥고 클리닉</h3><p>과로와 체력 소모가 큰 시기, 회복이 더딘 피로와 중요한 일정 전 컨디션 관리 등을 복용 목적과 건강상태에 맞춰 상담합니다.</p><span class="card-link">자세히 보기 <span aria-hidden="true">→</span></span></a>

      <a class="card symptom-card" href="{{ '/clinic/diet/' | relative_url }}" data-keywords="체중 식사 다이어트"><h3>다이어트 클리닉</h3><p>체중 변화와 식사·야식, 수면·스트레스, 소화와 활동량을 함께 살펴 개인별 체중관리 방향을 상담합니다.</p><span class="card-link">자세히 보기 <span aria-hidden="true">→</span></span></a>

<a class="card symptom-card" href="{{ '/clinic/skin/' | relative_url }}" data-keywords="가려움 두드러기 피부 여드름 건조"><h3>피부 클리닉</h3><p>두드러기,가려움, 여드름, 반복되는 피부 트러블, 건조함과 피부 컨디션 변화를 생활습관과 수면,소화,스트레스 상태와 함께 살펴봅니다.</p><span class="card-link">자세히 보기 <span aria-hidden="true">→</span></span></a>
      
    </div>
    <p id="symptom-empty" hidden>일치하는 진료 분야가 없습니다. 다른 증상 이름을 입력하거나 <a href="{{ site.data.clinic.phone_uri }}">전화로 문의해 주세요.</a></p>
  </div>
</section>

<section class="section patient-start" aria-labelledby="patient-start-title">
  <div class="container">
    <div class="section-head">
      <div><span class="eyebrow">YOUR FIRST STEP</span><h2 id="patient-start-title">처음 방문하셔도 편안하게.</h2></div>
      <p>초진부터 진료 후 관리까지, 방문 과정을 미리 확인해 보세요.</p>
    </div>
    <div class="patient-steps">
      <div><span>01 · 방문 전</span><h3>전화 문의·내원</h3><p>진료시간을 확인하고 현재 불편한 증상을 알려주세요. 검사자료나 복용약 목록이 있다면 준비해 주세요.</p></div>
      <div><span>02 · 진료</span><h3>증상·생활 상태 확인</h3><p>증상이 시작된 시기와 양상, 병력·복용약을 살펴 필요한 진찰과 진료 방향을 상담합니다.</p></div>
      <div><span>03 · 진료 후</span><h3>관리 방법 안내</h3><p>상태에 따라 생활관리와 추후 확인이 필요한 사항을 안내합니다. 치료 여부와 방법은 진찰 후 결정됩니다.</p></div>
    </div>
    <p class="patient-start-actions"><a class="button" href="{{ site.data.clinic.phone_uri }}">전화로 방문 전 문의하기</a> <a class="button secondary" href="{{ '/faq/' | relative_url }}">자주 묻는 질문 보기</a></p>
  </div>
</section>

<section class="director-intro-section">
  <div class="container director-intro-grid">

    <div class="director-intro-photo">
      <img
        src="{{ '/assets/img/director.jpg' | relative_url }}"
        alt="수원 약손한의원 강민정 대표원장">
    </div>

    <div class="director-intro-copy">
      <span class="eyebrow">DIRECTOR & PHILOSOPHY</span>

      <h2>
        질환만 보지 않고,<br>
        사람을 함께 봅니다.
      </h2>

      <p>
        2017년 개원 이후 한 자리에서 지역 주민의 건강을 함께 살피는
        <strong>동네주치의</strong>를 지향해 왔습니다.
      </p>

      <p>
        현재의 증상뿐 아니라 식사와 수면, 생활습관과 스트레스까지 함께 살펴
        환자분이 자신의 몸을 이해할 수 있도록 설명하는 진료를 중요하게 생각합니다.
      </p>

      <div class="director-name">
        <strong>강민정</strong>
        <span>약손한의원 대표원장</span>
      </div>

      <a class="card-link" href="{{ '/about/' | relative_url }}">
        원장 소개·진료철학 자세히 보기 →
      </a>
    </div>

  </div>
</section>

<section class="section soft" aria-labelledby="pulse-intro-title">
  <div class="container">
    <div class="section-head">
      <div><span class="eyebrow">PULSE DIAGNOSIS</span><h2 id="pulse-intro-title">환자의 이야기를 충분히 듣고,<br>맥을 세심하게 살핍니다.</h2></div>
      <p>약손한의원은 맥진을 중요한 진찰 과정으로 생각합니다. 식사와 수면, 소화, 피로와 스트레스 등 생활 상태와 다른 진찰 내용을 함께 살펴봅니다.</p>
    </div>
    <div class="cards clinic-cards">
      <article class="card">
        <img src="{{ '/assets/img/pulse/pulse-location.jpg' | relative_url }}" alt="촌 관 척 위치를 설명하는 맥진 안내 이미지" style="width:100%;height:auto;border-radius:12px" loading="lazy">
        <h3>촌·관·척을 나누어 살핍니다.</h3>
        <p>손목의 촌(寸)·관(關)·척(尺)을 나누어 맥의 특징을 살펴봅니다.</p>
      </article>
      <article class="card">
        <img src="{{ '/assets/img/pulse/pulse-pattern.jpg' | relative_url }}" alt="맥의 깊이와 속도 힘 긴장도를 설명하는 맥진 안내 이미지" style="width:100%;height:auto;border-radius:12px" loading="lazy">
        <h3>맥의 여러 특징을 관찰합니다.</h3>
        <p>맥의 빠르기뿐 아니라 깊이, 힘, 긴장도 등 여러 특징을 함께 관찰합니다.</p>
      </article>
      <article class="card">
        <h3>환자분이 이해할 수 있도록 설명합니다.</h3>
        <p>맥진과 문진, 다른 진찰 내용을 종합하여 설명하고, 필요할 때에는 이전 진료 때의 맥과 현재의 맥을 비교합니다.</p>
        <a class="card-link" href="{{ '/about/' | relative_url }}">원장님의 맥진과 진료철학 자세히 보기 →</a>
      </article>
    </div>
  </div>
</section>

<section class="section soft">
  <div class="container facts-band">
    <div class="fact-panel">
      <span class="eyebrow" style="color:#d6e3dd">CLINIC INFO</span>
      <h3>진료시간</h3>
      <div class="fact-list">
        <div class="fact-row"><span>월–금</span><strong>{{ site.data.clinic.hours.weekday }}<br>접수마감 {{ site.data.clinic.hours.reception_close }}</strong></div>
        <div class="fact-row"><span>점심시간</span><strong>{{ site.data.clinic.hours.lunch }}</strong></div>
        <div class="fact-row"><span>토요일</span><strong>{{ site.data.clinic.hours.saturday }}<br>{{ site.data.clinic.hours.saturday_lunch }}</strong></div>
        <div class="fact-row"><span>일요일·공휴일</span><strong>휴진</strong></div>
      </div>
    </div>
    <div class="fact-panel light">
      <span class="eyebrow">LOCATION</span>
      <h3>수원 팔달구 우만동</h3>
      <div class="fact-list">
        <div class="fact-row"><span>주소</span><strong>세지로 393<br>농협 우만지점 2층</strong></div>
        <div class="fact-row"><span>전화</span><strong>{{ site.data.clinic.phone }}</strong></div>
        <div class="fact-row"><span>오시는 길</span><strong><a href="{{ '/location/' | relative_url }}">상세 안내 →</a></strong></div>
      </div>
    </div>
  </div>
</section>

<section class="section" id="home-health-columns" aria-labelledby="home-health-columns-title">
  <div class="container">
    <div class="section-head">
  <div>
    <span class="eyebrow">HEALTH COLUMN</span>
    <h2 id="home-health-columns-title">약손한의원<br>건강칼럼</h2>
  </div>
  <p>진료실에서 자주 설명드리는 건강 주제를 이해하기 쉽게 한 편씩 정리합니다.</p>
</div>
    <div class="post-grid">
      {% for post in site.posts limit:6 %}
      <a class="post-card" href="{{ post.url | relative_url }}">
        <span class="tag">{{ post.category }}</span>
        <h3>{{ post.title }}</h3>
        <p>{{ post.description }}</p>
        <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: '%Y.%m.%d' }}</time>
      </a>
      {% endfor %}
    </div>
  </div>
</section>

<section class="section" id="naver-blog" aria-labelledby="naver-blog-title">
  <div class="container">
    <div class="section-head">
      <div><span class="eyebrow">NAVER BLOG</span><h2 id="naver-blog-title">약손한의원 네이버 블로그 최신 글</h2></div>
      <p>공식 네이버 블로그에 올라온 건강정보를 제목별로 찾아보세요. 원문은 네이버에서 읽을 수 있습니다.</p>
    </div>
    <div class="post-grid">
      {% for entry in site.data.naver_blog limit:6 %}
      <a class="post-card" href="{{ entry.url | escape }}">
        <span class="tag">네이버 블로그</span>
        <h3>{{ entry.title | escape }}</h3>
        <time datetime="{{ entry.date | escape }}">{{ entry.date | date: '%Y.%m.%d' }}</time>
        <p>원문 읽기 →</p>
      </a>
      {% endfor %}
    </div>
    <p><a class="button secondary" href="https://blog.naver.com/yakson17">네이버 블로그 전체 글 보기 →</a></p>
  </div>
</section>

<section class="section home-clips" id="home-naver-clips" aria-labelledby="home-clips-title">
  <div class="container">
    <div class="section-head"><div><h2 id="home-clips-title">한의사가 알려주는 건강관리</h2><p>최신 네이버 클립을 홈페이지에서 확인하세요.</p></div><a class="button secondary" href="{{ '/health-videos/' | relative_url }}">건강영상 전체 보기 →</a></div>
    <div class="home-clip-grid">
      {% for clip in site.data.naver_clips limit:3 %}
      <a class="home-clip-card" href="{{ '/health-videos/' | relative_url }}#clip-{{ clip.id | escape }}">
        <span class="home-clip-play" aria-hidden="true">▶</span>
        <span><strong>{{ clip.title | escape }}</strong><time datetime="{{ clip.date | escape }}">{{ clip.date | date: '%Y.%m.%d' }}</time></span>
        <span class="home-clip-arrow" aria-hidden="true">→</span>
      </a>
      {% endfor %}
    </div>
  </div>
</section>

<script>
(() => {
  const columns = document.getElementById('home-health-columns');
  const blog = document.getElementById('naver-blog');
  const clips = document.getElementById('home-naver-clips');
  if (!columns || !blog || !clips) return;
  const mobile = window.matchMedia('(max-width: 768px)');
  const arrange = () => {
    if (mobile.matches) {
      if (clips.nextElementSibling !== columns) clips.after(columns);
    } else if (columns.nextElementSibling !== blog) {
      blog.before(columns);
    }
  };
  arrange();
  if (mobile.addEventListener) mobile.addEventListener('change', arrange);
  else mobile.addListener(arrange);
})();
</script>

<section class="section soft">
  <div class="container">
    <div class="section-head">
      <div><span class="eyebrow">OFFICIAL CHANNELS</span><h2>약손한의원 공식 채널</h2></div>
      <p>홈페이지의 공식 정보와 함께 네이버 블로그·클립·인스타그램에서도 건강정보와 소식을 확인할 수 있습니다.</p>
    </div>
    <div class="channel-grid">
      <a class="channel-card" href="{{ site.data.clinic.naver_blog }}" rel="me noopener"><small>NAVER BLOG</small><strong>약손한의원 네이버 블로그</strong><span>자세한 건강정보와 기존 콘텐츠 보기 →</span></a>
      <a class="channel-card" href="{{ site.data.clinic.naver_clip }}" rel="me noopener"><small>NAVER CLIP</small><strong>약손한의원 네이버 클립</strong><span>짧은 영상으로 건강정보 보기 →</span></a>
      <a class="channel-card" href="{{ site.data.clinic.instagram }}" rel="me noopener"><small>INSTAGRAM</small><strong>@yaksonhani0</strong><span>인스타그램 콘텐츠 보기 →</span></a>
    </div>
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="container cta-band">
    <div><h2>내원 전 진료시간을<br>전화로 확인해 주세요.</h2><p>일요일·공휴일은 휴진이며, 임시 휴진이나 일정 변경은 전화로 확인해 주세요.</p></div>
    <a class="button" href="{{ site.data.clinic.phone_uri }}">{{ site.data.clinic.phone }}</a>
  </div>
</section>

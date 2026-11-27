/* Demo data only. Replace data access methods with backend APIs. */
window.DEMO = {
 shop:{name:'도화',location:'전주 남부시장 청년몰',address:'전북특별자치도 전주시 완산구 남부시장 청년몰',hours:'',phone:'',kakao:'',talk:'',instagram:'',store:'',brochure:''},
 purposes:['개업·승진 선물','집들이 선물','거실·매장 인테리어','키우기 쉬운 식물','꽃이 피는 식물','단체 답례품'],
 plants:[
 {id:'schefflera',name:'무늬 홍콩야자',image:'schefflera',description:'자연스럽게 뻗은 가지와 잎의 무늬가 공간에 편안한 분위기를 더해요.',status:'판매 중',price:65000,size:'약 55cm',tags:['집들이 선물','거실·매장 인테리어'],guide:'schefflera',date:'2026-11-26',visible:true,blog:''},
 {id:'monstera',name:'몬스테라',image:'monstera',description:'넓은 초록 잎이 매력적인 실내 식물. 밝은 간접광에서 건강하게 자라요.',status:'판매 중',price:45000,size:'약 40cm',tags:['거실·매장 인테리어','키우기 쉬운 식물'],guide:'monstera',date:'2026-11-25',visible:true,blog:''},
 {id:'schefflera-large',name:'홍콩야자 · 도자기 화분',image:'schefflera-2',description:'부드러운 질감의 화분과 풍성한 초록이 어우러진 구성입니다.',status:'예약 중',price:null,size:'',tags:['개업·승진 선물','집들이 선물'],guide:'schefflera',date:'2026-11-24',visible:true,blog:''},
 {id:'season-flower',name:'계절 꽃',image:'flowers',description:'계절에 어울리는 꽃을 소개합니다. 실제 구성은 상담을 통해 안내해요.',status:'판매 완료',price:null,size:'',tags:['꽃이 피는 식물','집들이 선물'],guide:'',date:'2026-11-22',visible:true,blog:''},
 {id:'green-gift',name:'식물 선물 구성',image:'gift',description:'소중한 마음을 전하기 위한 선물 구성입니다.',status:'판매 중',price:null,size:'',tags:['단체 답례품','개업·승진 선물'],guide:'',date:'2026-11-21',visible:true,blog:''},
 {id:'green-selection',name:'실내 식물 셀렉션',image:'plants',description:'공간의 밝기와 크기에 맞춰 식물을 함께 골라요.',status:'판매 중',price:null,size:'',tags:['키우기 쉬운 식물','거실·매장 인테리어'],guide:'',date:'2026-11-20',visible:true,blog:''}],
 classes:[{id:'c1',name:'나만의 반려식물 만들기',description:'식물과 화분을 고르고 직접 분갈이하는 원데이 클래스.',image:'schefflera-2',status:'모집 중',price:45000,people:'4~8명',duration:'90분',season:'상시',outreach:true,visible:true},{id:'c2',name:'단체 원예 클래스',description:'기관과 기업을 위한 맞춤형 원예 프로그램입니다.',image:'studio',status:'모집 중',price:null,people:'협의',duration:'60~90분',season:'상시',outreach:true,visible:true}],
 cases:[{id:'e1',name:'학교 단체 원예 수업',description:'함께 식물을 심고 돌보는 시간을 가진 수업 예시입니다.',type:'학교',image:'plants',date:'2026-11-18',visible:true},{id:'e2',name:'복지관 반려식물 프로그램',description:'식물을 매개로 함께 이야기를 나누는 프로그램 예시입니다.',type:'복지관',image:'studio',date:'2026-11-12',visible:true}],
 guides:[{id:'schefflera',name:'홍콩야자',image:'schefflera',difficulty:'쉬움',light:'밝은 간접광',water:'겉흙이 마르면 충분히 주세요.',temp:'18~26℃',humidity:'통풍이 되는 실내',season:'겨울에는 물 주는 횟수를 줄이세요.',issues:'잎이 노랗게 변하면 과습과 빛을 확인하세요.',visible:true},{id:'monstera',name:'몬스테라',image:'monstera',difficulty:'쉬움',light:'밝은 간접광',water:'겉흙이 마르면 화분 아래로 물이 흐를 만큼 주세요.',temp:'18~28℃',humidity:'보통~높음',season:'추운 창가와 냉난방기 바람을 피하세요.',issues:'잎 끝이 마르면 물과 습도 상태를 확인하세요.',visible:true}],
 inquiries:[{id:'i1',name:'김○○',phone:'010-0000-1234',org:'예시 학교',type:'출강',place:'전주',people:'20명',date:'2026-11-26',message:'원예 체험 수업 견적 문의',status:'접수',memo:''}],
 qr:[{id:'DEMO23',guide:'schefflera',active:true,total:12,recent:4}], works:[{id:'w1',name:'도화의 식물 연출',image:'studio',description:'대표 작품 예시',visible:true}]
};

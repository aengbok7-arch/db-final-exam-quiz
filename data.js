window.TRAP_NOTES = [
  {
    id: 'trap-1',
    title: 'Ch07-06 · 모든 데이터 타입에 사용 가능한 집계함수',
    desc: '교재 사진 필기에는 MAX에 표시되어 있으나, 문자·날짜·숫자 등 모든 데이터 타입에 공통으로 사용할 수 있는 집계함수는 COUNT입니다.',
    targetQuestionId: 43
  },
  {
    id: 'trap-2',
    title: 'Ch07-17 & 20 · COUNT(*) vs COUNT(속성) 및 LEFT OUTER JOIN 투플 수',
    desc: 'Ch07-17은 COUNT(*)=4, COUNT(나이)=3 (NULL 제외)입니다. Ch07-20은 LEFT OUTER JOIN이므로 예약이 없는 객실 R103도 결과에 포함되어 총 4개 투플이 출력됩니다.',
    targetQuestionId: 53
  },
  {
    id: 'trap-3',
    title: "Ch07-30 · 관계 대수 → SQL 변환 시 쉼표(,) 오타 주의",
    desc: "WHERE 절에서 두 조건을 연결할 때 `출판사 = '한빛', AND 재고량 >= 50`처럼 '한빛' 뒤에 쉼표(,)를 넣으면 SQL 문법 오류가 발생합니다. 반드시 쉼표 없이 `AND`로 연결하세요.",
    targetQuestionId: 61
  },
  {
    id: 'trap-4',
    title: 'Ch09-12 & 13 · 관계의 속성 및 매핑 카디널리티·참여 특성',
    desc: 'Ch09-12에서 학생-과목 수강 관계의 속성은 `수강학기, 성적`입니다. Ch09-13에서는 `부서 : 직원 = 1 : N`, `직원 필수 참여`, `부서 선택 참여`가 정답입니다.',
    targetQuestionId: 79
  }
];

window.EXAM_QUESTIONS = [
  // ================= PART 1. 객관식 (8문항, Q01 ~ Q08) =================
  {
    id: 1,
    part: 'PART 1',
    type: 'mc',
    ch: '05',
    source: 'Ch05-26',
    prompt: '다음 중 릴레이션의 특성으로 옳지 않은 것은?',
    options: [
      '하나의 릴레이션에서 투플 사이의 순서는 없다.',
      '하나의 릴레이션에서 속성의 순서는 중요한 의미를 지닌다.',
      '하나의 릴레이션에 있는 모든 투플은 서로 다른 값을 가진다.',
      '모든 속성의 값은 논리적으로 더는 분해할 수 없는 원자 값만 허용된다.'
    ],
    answer: 1,
    explanation: '릴레이션은 집합의 성질을 가지므로 투플의 순서뿐 아니라 속성의 순서도 무의미합니다.'
  },
  {
    id: 2,
    part: 'PART 1',
    type: 'mc',
    ch: '05',
    source: 'Ch05-27',
    prompt: '다음 외래키(Foreign Key)에 대한 설명 중 적합한 것만 모두 고른 것은?',
    stimulus: [
      {
        type: 'list',
        items: [
          'Ⓐ 외래키와 이에 대응되는 기본키는 이름이 같아야 한다.',
          'Ⓑ 외래키와 이에 대응되는 기본키는 도메인이 같아야 한다.',
          'Ⓒ 여러 후보키 중에서 기본키로 선택되지 못한 후보키들이다.',
          'Ⓓ 외래키를 가진 릴레이션과 대응되는 기본키를 가진 릴레이션은 반드시 달라야 한다.',
          'Ⓔ 릴레이션 R1에 속한 속성 집합이 다른 릴레이션 R2의 기본키를 참조하는 것을 의미한다.',
          'Ⓕ 외래키를 가진 릴레이션을 \'참조하는 릴레이션\', 대응되는 기본키를 가진 릴레이션을 \'참조되는 릴레이션\'이라 한다.'
        ]
      }
    ],
    options: ['Ⓐ, Ⓑ, Ⓔ', 'Ⓑ, Ⓒ, Ⓕ', 'Ⓑ, Ⓔ, Ⓕ', 'Ⓑ, Ⓓ, Ⓔ, Ⓕ'],
    answer: 2,
    explanation: '외래키와 기본키는 도메인이 같아야 하지만 속성 이름은 달라도 됩니다(Ⓐ X). 같은 릴레이션 내 기본키를 자기 참조할 수도 있으며(Ⓓ X), Ⓒ는 대체키에 대한 설명입니다.'
  },
  {
    id: 3,
    part: 'PART 1',
    type: 'mc',
    ch: '05',
    source: 'Ch05-35',
    prompt: '다음 직원 릴레이션(기본키: 직원번호)을 관계 데이터 모델의 릴레이션 특성 및 제약조건 관점에서 검토할 때, 문제점을 바르게 지적한 것은?',
    stimulus: [
      {
        type: 'tables',
        tables: [
          {
            title: '직원 릴레이션',
            pkHeaders: ['직원번호'],
            headers: ['직원번호', '직원이름', '부서', '보유 자격증', '입사일'],
            rows: [
              ['E001', '김정수', '영업팀', '정보처리기사, SQLD', '2026-03-02'],
              ['E002', '이충호', '인사팀', 'SQLD', '2024-05-01'],
              ['E003', '강준규', '기획팀', 'NULL', '2025-10-05'],
              ['NULL', '김정수', '홍보팀', '빅데이터분석기사', '2026-09-01']
            ]
          }
        ]
      }
    ],
    options: [
      '직원이름에 \'김정수\'가 중복되어 개체 무결성 제약조건을 위반한다.',
      'E003 투플의 보유 자격증이 NULL이므로 개체 무결성 제약조건을 위반한다.',
      'E001 투플의 보유 자격증에 다중 값이 들어 있어 속성의 원자성 특성을 위반하고, 마지막 투플의 직원번호가 NULL이므로 개체 무결성 제약조건을 위반한다.',
      '입사일이 날짜순으로 정렬되어 있지 않아 릴레이션의 투플 순서 특성을 위반한다.'
    ],
    answer: 2,
    explanation: '모든 속성 값은 원자 값이어야 하므로 `정보처리기사, SQLD`는 원자성 위배이며, 기본키 `직원번호`에 NULL이 들어가 개체 무결성 제약조건을 위반합니다(`보유 자격증`의 NULL은 허용됨).'
  },
  {
    id: 4,
    part: 'PART 1',
    type: 'mc',
    ch: '07',
    source: 'Ch07-18',
    prompt: '다음 진료 테이블에서 진료과별 진료 건수와 평균 진료비를 검색하려고 한다. 오류가 발생할 가능성이 가장 높은 SQL 문은?',
    stimulus: [
      { type: 'box', text: '진료(진료번호, 환자번호, 진료과, 의사이름, 진료비)' }
    ],
    codeOptions: true,
    options: [
      'SELECT 진료과, COUNT(*)\nFROM 진료\nGROUP BY 진료과;',
      'SELECT 진료과, AVG(진료비)\nFROM 진료\nGROUP BY 진료과;',
      'SELECT 진료과, 의사이름, COUNT(*)\nFROM 진료\nGROUP BY 진료과;',
      'SELECT 진료과, MAX(진료비)\nFROM 진료\nGROUP BY 진료과;'
    ],
    answer: 2,
    explanation: '`GROUP BY 진료과`를 사용할 때 `SELECT` 절에는 그룹화 기준 속성(`진료과`)과 집계함수만 올 수 있습니다. `GROUP BY`에 없는 일반 속성 `의사이름`을 넣으면 오류가 발생합니다.'
  },
  {
    id: 5,
    part: 'PART 1',
    type: 'mc',
    ch: '07',
    source: 'Ch07-33(1)',
    prompt: '다음 조건을 만족하도록 의사(의사번호(PK), 의사이름, 소속, 근무연수) 테이블을 생성하는 SQL 문으로 가장 적절한 것은?',
    stimulus: [
      {
        type: 'list',
        items: [
          "소속 속성의 값을 입력하지 않으면 자동으로 '내과'가 지정된다.",
          '근무연수는 1년 이상 40년 이하 범위의 값을 가진다.'
        ]
      }
    ],
    codeOptions: true,
    options: [
      "CREATE TABLE 의사 (\n  의사번호 CHAR(4) NOT NULL,\n  의사이름 VARCHAR(20),\n  소속 VARCHAR(20) CHECK '내과',\n  근무연수 INT DEFAULT (근무연수 >= 1 AND 근무연수 <= 40),\n  PRIMARY KEY(의사번호)\n);",
      "CREATE TABLE 의사 (\n  의사번호 CHAR(4) NOT NULL,\n  의사이름 VARCHAR(20),\n  소속 VARCHAR(20) DEFAULT '내과',\n  근무연수 INT CHECK (근무연수 >= 1 AND 근무연수 <= 40),\n  PRIMARY KEY(의사번호)\n);",
      "CREATE TABLE 의사 (\n  의사번호 CHAR(4) NOT NULL,\n  의사이름 VARCHAR(20),\n  소속 VARCHAR(20) DEFAULT '내과',\n  근무연수 INT CHECK (근무연수 > 1 AND 근무연수 < 40),\n  PRIMARY KEY(의사번호)\n);",
      "CREATE TABLE 의사 (\n  의사번호 CHAR(4) NOT NULL,\n  의사이름 VARCHAR(20),\n  소속 VARCHAR(20) NOT NULL '내과',\n  근무연수 INT UNIQUE (근무연수 >= 1 AND 근무연수 <= 40),\n  PRIMARY KEY(의사번호)\n);"
    ],
    answer: 1,
    explanation: "기본값 지정은 `DEFAULT '내과'`, 값의 범위 제한(1년 이상 40년 이하)은 `CHECK (근무연수 >= 1 AND 근무연수 <= 40)`를 사용합니다."
  },
  {
    id: 6,
    part: 'PART 1',
    type: 'mc',
    ch: '07',
    source: 'Ch07-34(2)',
    prompt: '수강(학번, 과목번호, 중간성적, 기말성적, 학점) 테이블에서 3명 이상의 학생이 수강하는 과목에 대해 과목별 등록 학생의 수(학생수)와 기말성적의 평균(성적평균)을 검색하는 SQL 문으로 옳은 것은?',
    codeOptions: true,
    options: [
      'SELECT 과목번호, COUNT(*) AS 학생수, AVG(기말성적) AS 성적평균\nFROM 수강\nWHERE COUNT(*) >= 3\nGROUP BY 과목번호;',
      'SELECT 과목번호, COUNT(*) AS 학생수, AVG(기말성적) AS 성적평균\nFROM 수강\nGROUP BY 과목번호\nHAVING COUNT(*) >= 3;',
      'SELECT 과목번호, COUNT(*) AS 학생수, AVG(기말성적) AS 성적평균\nFROM 수강\nGROUP BY 과목번호\nHAVING COUNT(*) > 3;',
      'SELECT 과목번호, COUNT(*) AS 학생수, AVG(기말성적) AS 성적평균\nFROM 수강\nHAVING COUNT(*) >= 3;'
    ],
    answer: 1,
    explanation: '그룹별 집계 조건(`COUNT(*) >= 3`)은 `WHERE` 절이 아니라 `GROUP BY 과목번호`와 함께 `HAVING` 절에 작성해야 합니다.'
  },
  {
    id: 7,
    part: 'PART 1',
    type: 'mc',
    ch: '07',
    source: 'Ch07-35(1)',
    prompt: '도서관 대출 관리 시스템에서 아직 반납하지 않은 대출 건(반납일자가 NULL)에 대해 회원이름, 도서명, 대출일자를 대출일자가 빠른 순으로 검색하는 SQL 문으로 옳은 것은?',
    stimulus: [
      {
        type: 'box',
        text: '회원(회원번호, 회원이름, 가입일자, 등급)\n도서(도서번호, 도서명, 분야, 출판사, 보유권수)\n대출(대출번호, 회원번호, 도서번호, 대출일자, 반납일자)'
      }
    ],
    codeOptions: true,
    options: [
      'SELECT 회원.회원이름, 도서.도서명, 대출.대출일자\nFROM 회원, 도서, 대출\nWHERE 회원.회원번호 = 대출.회원번호\n  AND 도서.도서번호 = 대출.도서번호\n  AND 대출.반납일자 = NULL\nORDER BY 대출.대출일자 ASC;',
      'SELECT 회원.회원이름, 도서.도서명, 대출.대출일자\nFROM 회원, 도서, 대출\nWHERE 회원.회원번호 = 대출.회원번호\n  AND 도서.도서번호 = 대출.도서번호\n  AND 대출.반납일자 IS NULL\nORDER BY 대출.대출일자 DESC;',
      'SELECT 회원.회원이름, 도서.도서명, 대출.대출일자\nFROM 회원, 도서, 대출\nWHERE 회원.회원번호 = 대출.회원번호\n  AND 도서.도서번호 = 대출.도서번호\n  AND 대출.반납일자 IS NULL\nORDER BY 대출.대출일자 ASC;',
      'SELECT 회원.회원이름, 도서.도서명, 대출.대출일자\nFROM 회원, 도서, 대출\nWHERE 대출.반납일자 IS NULL\nORDER BY 대출.대출일자 ASC;'
    ],
    answer: 2,
    explanation: 'NULL 비교는 `= NULL`이 아니라 `IS NULL`을 써야 하며, 대출일자가 빠른 순은 오름차순(`ASC`), 그리고 3개 테이블의 조인 조건을 반드시 명시해야 합니다.'
  },
  {
    id: 8,
    part: 'PART 1',
    type: 'mc',
    ch: '09',
    source: 'Ch09-08',
    prompt: '다음 E-R 관계를 릴레이션 스키마로 변환할 때, 옳게 변환된 릴레이션은? (단, PK는 기본키, FK는 외래키를 의미한다.)',
    stimulus: [
      {
        type: 'list',
        items: [
          '학생(학번, 이름) —(n)——<지도>——(1)— 교수(교번, 이름)',
          '교수(교번, 이름) —(1)——<강의>——(n)— 과목(과목번호, 과목명)',
          '학생(학번, 이름) —(n)——<수강(성적)>——(m)— 과목(과목번호, 과목명)'
        ]
      }
    ],
    options: [
      '학생(학번(PK), 이름, 교번(FK))',
      '교수(교번(PK), 이름, 과목번호(FK))',
      '과목(과목번호(PK), 과목명, 학번(FK))',
      '수강(학번(PK, FK), 과목번호(FK)) — 성적 누락 및 과목번호 PK 누락'
    ],
    answer: 0,
    explanation: '1:n 관계(<지도>, <강의>)는 n측인 `학생(교번 FK)`과 `과목(교번 FK)`에 외래키가 들어가며, n:m 관계(<수강>)는 `(학번, 과목번호)`가 복합 PK 겸 FK이고 관계 속성 `성적`을 포함해야 합니다.'
  },

  // ================= PART 2. 단답·빈칸 (72문항, Q09 ~ Q80 — 전부 1문항 1개념) =================
  // --- Ch.05 관계 데이터 모델 (27문항, Q09 ~ Q35) ---
  {
    id: 9,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-01',
    prompt: '개체에 관한 데이터를 릴레이션이라 불리는 테이블 형태로 저장하고, 릴레이션들 사이의 관계는 기본키와 이를 참조하는 외래키로 표현하는 논리적 데이터 모델을 무엇이라 하는가?',
    fields: [
      {
        key: 'ans',
        label: '정답 입력',
        placeholder: '정답 입력',
        modelAnswer: '관계 데이터 모델',
        matchMode: 'exact',
        accepted: ['관계 데이터 모델', '관계데이터모델', '관계 모델', '관계형 데이터 모델']
      }
    ],
    explanation: '테이블(릴레이션)과 기본키·외래키 중심으로 데이터를 표현하는 논리적 모델은 `관계 데이터 모델`입니다.'
  },
  {
    id: 10,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-24',
    prompt: '관계 데이터 모델에서 하나의 속성이 가질 수 있는 모든 값들의 집합을 무엇이라 하는가?',
    fields: [
      {
        key: 'ans',
        label: '정답 입력',
        placeholder: '정답 입력',
        modelAnswer: '도메인',
        matchMode: 'exact',
        accepted: ['도메인', 'domain']
      }
    ],
    explanation: '하나의 속성이 가질 수 있는 모든 원자 값들의 집합을 `도메인(domain)`이라고 합니다.'
  },
  {
    id: 11,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-02',
    prompt: '다음 문장의 빈칸 Ⓐ, Ⓑ에 알맞은 용어를 쓰시오.',
    stimulus: [
      {
        type: 'box',
        text: '릴레이션 스키마는 릴레이션의 논리적 구조로 ( Ⓐ )인 특징이 있고,\n릴레이션 인스턴스는 어느 한 시점의 투플 집합으로 ( Ⓑ )인 특징이 있다.'
      }
    ],
    fields: [
      {
        key: 'a',
        label: 'Ⓐ 빈칸 (스키마의 특징)',
        placeholder: '정답 입력',
        modelAnswer: '정적',
        matchMode: 'exact',
        accepted: ['정적', '정적인', 'static']
      },
      {
        key: 'b',
        label: 'Ⓑ 빈칸 (인스턴스의 특징)',
        placeholder: '정답 입력',
        modelAnswer: '동적',
        matchMode: 'exact',
        accepted: ['동적', '동적인', 'dynamic']
      }
    ],
    explanation: '릴레이션 스키마는 잘 변하지 않으므로 정적(내포) 특징을, 릴레이션 인스턴스는 수시로 변하므로 동적(외연) 특징을 가집니다.'
  },
  {
    id: 12,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-05',
    prompt: '다음 문장의 빈칸 Ⓐ, Ⓑ, Ⓒ에 알맞은 용어를 쓰시오.',
    stimulus: [
      { type: 'box', text: '관계 데이터 모델 관련 용어 중 행은 ( Ⓐ ), 열은 ( Ⓑ ), 그리고 ( Ⓒ )는 릴레이션이라 부른다.' }
    ],
    fields: [
      {
        key: 'a',
        label: 'Ⓐ 빈칸 (행)',
        placeholder: '정답 입력',
        modelAnswer: '투플(tuple)',
        matchMode: 'exact',
        accepted: ['투플', '튜플', 'tuple', '투플(tuple)', '튜플(tuple)']
      },
      {
        key: 'b',
        label: 'Ⓑ 빈칸 (열)',
        placeholder: '정답 입력',
        modelAnswer: '속성(attribute)',
        matchMode: 'exact',
        accepted: ['속성', 'attribute', '속성(attribute)']
      },
      {
        key: 'c',
        label: 'Ⓒ 빈칸 (릴레이션)',
        placeholder: '정답 입력',
        modelAnswer: '테이블(table)',
        matchMode: 'exact',
        accepted: ['테이블', 'table', '테이블(table)']
      }
    ],
    explanation: '관계 데이터 모델에서 행은 투플(tuple), 열은 속성(attribute), 테이블(table)은 릴레이션(relation)입니다.'
  },
  {
    id: 13,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-06',
    prompt: '관계 데이터 모델에서 릴레이션을 구성하는 모든 속성의 개수를 무엇이라 하는가?',
    fields: [
      {
        key: 'ans',
        label: '정답 입력',
        placeholder: '정답 입력',
        modelAnswer: '차수(degree)',
        matchMode: 'exact',
        accepted: ['차수', 'degree', '차수(degree)', '디그리']
      }
    ],
    explanation: '릴레이션을 구성하는 전체 속성(열)의 개수는 `차수(degree)`입니다.'
  },
  {
    id: 14,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-10',
    prompt: '한 릴레이션의 스키마가 속성 5개, 후보키 3개를 가지고 그 스키마에 대응하는 릴레이션 인스턴스가 10개의 투플을 갖는다면 그 릴레이션의 카디널리티는 얼마인가?',
    fields: [
      {
        key: 'ans',
        label: '카디널리티 입력',
        placeholder: '숫자 입력',
        modelAnswer: '10',
        matchMode: 'exact',
        accepted: ['10', '10개']
      }
    ],
    explanation: '카디널리티(cardinality)는 릴레이션에 존재하는 전체 투플(행)의 개수이므로 `10`입니다.'
  },
  {
    id: 15,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-11',
    prompt: '다음 문장이 맞으면 O, 틀리면 X를 입력하시오.',
    stimulus: [
      { type: 'box', text: '널(NULL) 값은 숫자 0이나 공백 문자와 같은 의미로 해석해야 한다.' }
    ],
    fields: [
      {
        key: 'ans',
        label: 'O 또는 X',
        placeholder: 'O 또는 X 입력',
        modelAnswer: 'X',
        matchMode: 'exact',
        accepted: ['x', '×', '거짓', '틀림']
      }
    ],
    explanation: 'NULL은 "아직 모르는 값" 또는 "적합한 값이 없음"을 뜻하며 숫자 0이나 공백 문자와 다릅니다(X).'
  },
  {
    id: 16,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-25(1)',
    prompt: '다음 문장이 맞으면 O, 틀리면 X를 입력하시오.',
    stimulus: [
      { type: 'box', text: '슈퍼키는 후보키이기도 하다.' }
    ],
    fields: [
      {
        key: 'ans',
        label: 'O 또는 X',
        placeholder: 'O 또는 X 입력',
        modelAnswer: 'X',
        matchMode: 'exact',
        accepted: ['x', '×', '거짓', '틀림']
      }
    ],
    explanation: '모든 후보키는 슈퍼키이지만, 슈퍼키는 최소성을 만족하지 않을 수 있으므로 후보키가 아닐 수 있습니다(X).'
  },
  {
    id: 17,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-25(2)',
    prompt: '다음 문장이 맞으면 O, 틀리면 X를 입력하시오.',
    stimulus: [
      { type: 'box', text: '기본키는 후보키이기도 하다.' }
    ],
    fields: [
      {
        key: 'ans',
        label: 'O 또는 X',
        placeholder: 'O 또는 X 입력',
        modelAnswer: 'O',
        matchMode: 'exact',
        accepted: ['o', '○', '참', '맞음']
      }
    ],
    explanation: '기본키는 여러 후보키 중에서 대표로 선택된 키이므로 후보키이기도 합니다(O).'
  },
  {
    id: 18,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-25(3)',
    prompt: '다음 문장이 맞으면 O, 틀리면 X를 입력하시오.',
    stimulus: [
      { type: 'box', text: '기본키로 외래키를 사용할 수 있다.' }
    ],
    fields: [
      {
        key: 'ans',
        label: 'O 또는 X',
        placeholder: 'O 또는 X 입력',
        modelAnswer: 'O',
        matchMode: 'exact',
        accepted: ['o', '○', '참', '맞음']
      }
    ],
    explanation: '외래키 속성이 해당 릴레이션의 기본키(또는 복합 기본키 일부) 역할을 겸할 수 있습니다(O).'
  },
  {
    id: 19,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-25(4)',
    prompt: '다음 문장이 맞으면 O, 틀리면 X를 입력하시오.',
    stimulus: [
      { type: 'box', text: '외래키는 널(NULL) 값이 허용되지 않는다.' }
    ],
    fields: [
      {
        key: 'ans',
        label: 'O 또는 X',
        placeholder: 'O 또는 X 입력',
        modelAnswer: 'X',
        matchMode: 'exact',
        accepted: ['x', '×', '거짓', '틀림']
      }
    ],
    explanation: 'NULL이 허용되지 않는 것은 기본키(개체 무결성)이며, 외래키는 경우에 따라 NULL 값을 가질 수 있습니다(X).'
  },
  {
    id: 20,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-12',
    prompt: '하나의 릴레이션 내 속성 또는 속성들의 집합으로 구성되고, 릴레이션에 있는 모든 투플에 대해 유일성은 만족시키지만 최소성은 만족시키지 못하는 키를 무엇이라 하는가?',
    fields: [
      {
        key: 'ans',
        label: '정답 입력',
        placeholder: '정답 입력',
        modelAnswer: '슈퍼키',
        matchMode: 'exact',
        accepted: ['슈퍼키', '슈퍼 키', 'superkey', 'super key']
      }
    ],
    explanation: '유일성만 만족하고 최소성은 만족하지 못하는 키는 `슈퍼키`입니다.'
  },
  {
    id: 21,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-20',
    prompt: '관계 데이터 모델에서 후보키가 반드시 만족해야 하는 두 가지 성질을 쓰시오.',
    fields: [
      {
        key: 'ans',
        label: '두 가지 성질 입력',
        placeholder: '쉼표(,)로 구분하여 모두 입력',
        modelAnswer: '유일성, 최소성',
        matchMode: 'keywords',
        keywordGroups: [['유일'], ['최소']]
      }
    ],
    explanation: '후보키는 투플을 유일하게 구별하는 `유일성`과 꼭 필요한 최소 속성만 포함하는 `최소성`을 모두 만족해야 합니다.'
  },
  {
    id: 22,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-29',
    prompt: '여러 후보키 중에서 기본키로 선택되지 못한 나머지 후보키를 무엇이라 하는가?',
    fields: [
      {
        key: 'ans',
        label: '정답 입력',
        placeholder: '정답 입력',
        modelAnswer: '대체키',
        matchMode: 'exact',
        accepted: ['대체키', '대체 키', 'alternate key']
      }
    ],
    explanation: '후보키 중 기본키로 선택되지 못한 키를 `대체키(alternate key)`라고 합니다.'
  },
  {
    id: 23,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-13',
    prompt: '다음 문장의 빈칸 Ⓐ, Ⓑ에 알맞은 키 용어를 쓰시오.',
    stimulus: [
      { type: 'box', text: '투플을 유일하게 구별하는 속성(집합)으로 검색·정렬할 때 주로 사용하는 키는 ( Ⓐ ),\n릴레이션들 사이의 관계를 표현하는 키는 ( Ⓑ )다.' }
    ],
    fields: [
      {
        key: 'a',
        label: 'Ⓐ 빈칸',
        placeholder: '정답 입력',
        modelAnswer: '기본키',
        matchMode: 'exact',
        accepted: ['기본키', '기본 키', 'primary key', 'pk']
      },
      {
        key: 'b',
        label: 'Ⓑ 빈칸',
        placeholder: '정답 입력',
        modelAnswer: '외래키',
        matchMode: 'exact',
        accepted: ['외래키', '외래 키', 'foreign key', 'fk']
      }
    ],
    explanation: '검색/정렬의 대표 식별 키는 `기본키`, 릴레이션 간 관계를 표현하는 키는 `외래키`입니다.'
  },
  {
    id: 24,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-15',
    prompt: '기본키를 구성하는 모든 속성은 널(NULL) 값을 가질 수 없음을 의미하는 무결성 제약조건을 무엇이라 하는가?',
    fields: [
      {
        key: 'ans',
        label: '정답 입력',
        placeholder: '정답 입력',
        modelAnswer: '개체 무결성 제약조건',
        matchMode: 'exact',
        accepted: ['개체 무결성 제약조건', '개체무결성제약조건', '개체 무결성', '개체무결성']
      }
    ],
    explanation: '기본키의 NOT NULL 규칙은 `개체 무결성 제약조건`입니다.'
  },
  {
    id: 25,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-17',
    prompt: '릴레이션 A의 기본키 값을 변경하려면 이를 참조하는 릴레이션 B의 외래키 값도 함께 변경해야 하는 특성과 관련된 무결성 제약조건을 무엇이라 하는가?',
    fields: [
      {
        key: 'ans',
        label: '정답 입력',
        placeholder: '정답 입력',
        modelAnswer: '참조 무결성 제약조건',
        matchMode: 'exact',
        accepted: ['참조 무결성 제약조건', '참조무결성제약조건', '참조 무결성', '참조무결성']
      }
    ],
    explanation: '외래키가 존재하지 않는 기본키를 참조할 수 없도록 하는 규칙은 `참조 무결성 제약조건`입니다.'
  },
  {
    id: 26,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-21',
    prompt: '고객 릴레이션의 속성이 고객아이디(PK), 회원번호, 이메일, 이름, 전화번호이고, 회원번호와 이메일은 모든 고객마다 다르다고 가정한다. 아래 보기 중 슈퍼키이지만 후보키는 아닌 것을 모두 고르시오.',
    stimulus: [
      { type: 'box', text: '① {회원번호}   ② {고객아이디}   ③ {이메일, 이름}\n④ {이름, 전화번호}   ⑤ {고객아이디, 이름, 전화번호}' }
    ],
    fields: [
      {
        key: 'ans',
        label: '해당하는 번호(또는 집합) 모두 입력',
        placeholder: '번호 또는 집합을 쉼표(,)로 구분 입력',
        modelAnswer: '③, ⑤ ({이메일, 이름}, {고객아이디, 이름, 전화번호})',
        matchMode: 'keywords',
        anyGroupSets: [
          [['3', '③'], ['5', '⑤']],
          [['이메일'], ['고객아이디'], ['전화번호']]
        ]
      }
    ],
    explanation: '① {회원번호}, ② {고객아이디}는 후보키이고, ④ {이름, 전화번호}는 슈퍼키가 아닙니다. 유일성은 만족하지만 최소성을 만족하지 못하는 ③, ⑤가 정답입니다.'
  },
  {
    id: 27,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-22',
    prompt: '다음 문장의 빈칸 Ⓐ, Ⓑ에 알맞은 키 용어를 쓰시오.',
    stimulus: [
      { type: 'box', text: '업무상 의미를 가진 속성을 키로 사용하는 것은 ( Ⓐ )이고, 식별을 위해 시스템이 별도로 부여한 키는 ( Ⓑ )이다.' }
    ],
    fields: [
      {
        key: 'a',
        label: 'Ⓐ 빈칸',
        placeholder: '정답 입력',
        modelAnswer: '자연키',
        matchMode: 'exact',
        accepted: ['자연키', '자연 키', 'natural key']
      },
      {
        key: 'b',
        label: 'Ⓑ 빈칸',
        placeholder: '정답 입력',
        modelAnswer: '대리키',
        matchMode: 'exact',
        accepted: ['대리키', '대리 키', '인조키', 'surrogate key']
      }
    ],
    explanation: '업무적 의미가 있는 속성 키는 `자연키`, 시스템이 식별을 위해 별도로 부여한 키는 `대리키`입니다.'
  },
  {
    id: 28,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-30(1)',
    prompt: '다음 사원 릴레이션의 차수(degree)는 얼마인가?',
    stimulus: [
      {
        type: 'tables',
        tables: [
          {
            title: '사원 릴레이션',
            headers: ['사원번호', '사원이름', '나이', '주소', '직급'],
            rows: [
              ['E001', '홍준화', '30', '서울시 마포구', '대리'],
              ['E002', '김연주', '28', '서울시 영등포구', '사원'],
              ['E003', '이명기', '32', '서울시 강남구', '과장']
            ]
          }
        ]
      }
    ],
    fields: [
      {
        key: 'ans',
        label: '차수 입력',
        placeholder: '숫자 입력',
        modelAnswer: '5',
        matchMode: 'exact',
        accepted: ['5', '5개']
      }
    ],
    explanation: '사원번호, 사원이름, 나이, 주소, 직급으로 총 5개의 속성이 있으므로 차수는 `5`입니다.'
  },
  {
    id: 29,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-30(2)',
    prompt: '다음 사원 릴레이션의 카디널리티(cardinality)는 얼마인가?',
    stimulus: [
      {
        type: 'tables',
        tables: [
          {
            title: '사원 릴레이션',
            headers: ['사원번호', '사원이름', '나이', '주소', '직급'],
            rows: [
              ['E001', '홍준화', '30', '서울시 마포구', '대리'],
              ['E002', '김연주', '28', '서울시 영등포구', '사원'],
              ['E003', '이명기', '32', '서울시 강남구', '과장']
            ]
          }
        ]
      }
    ],
    fields: [
      {
        key: 'ans',
        label: '카디널리티 입력',
        placeholder: '숫자 입력',
        modelAnswer: '3',
        matchMode: 'exact',
        accepted: ['3', '3개']
      }
    ],
    explanation: '투플(행)이 3개이므로 카디널리티는 `3`입니다.'
  },
  {
    id: 30,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-30(4)',
    prompt: '다음 사원 릴레이션에서 기본키로 가장 적합한 속성은 무엇인가?',
    stimulus: [
      {
        type: 'tables',
        tables: [
          {
            title: '사원 릴레이션',
            headers: ['사원번호', '사원이름', '나이', '주소', '직급'],
            rows: [
              ['E001', '홍준화', '30', '서울시 마포구', '대리'],
              ['E002', '김연주', '28', '서울시 영등포구', '사원'],
              ['E003', '이명기', '32', '서울시 강남구', '과장']
            ]
          }
        ]
      }
    ],
    fields: [
      {
        key: 'ans',
        label: '속성명 입력',
        placeholder: '정답 입력',
        modelAnswer: '사원번호',
        matchMode: 'exact',
        accepted: ['사원번호']
      }
    ],
    explanation: '동명이인이나 중복 값 없이 모든 사원을 유일하게 식별할 수 있는 `사원번호`가 기본키로 가장 적합합니다.'
  },
  {
    id: 31,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-31, 32',
    prompt: '외래키(참조하는 릴레이션) 측에서 Insert, Delete, Update 연산 중 참조 무결성 제약조건 만족 여부를 검사해야 하는 연산 2가지를 쓰시오.',
    fields: [
      {
        key: 'ans',
        label: '연산 2가지 입력',
        placeholder: '쉼표(,)로 구분하여 모두 입력',
        modelAnswer: 'Insert, Update (삽입, 수정)',
        matchMode: 'keywords',
        keywordGroups: [['insert', '삽입'], ['update', '수정', '변경']]
      }
    ],
    explanation: '외래키 측에서는 새로운 외래키 값이 들어오거나 바뀔 때(`Insert, Update`) 참조 무결성을 검사해야 합니다.'
  },
  {
    id: 32,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-31, 32',
    prompt: '외래키에 의해 참조되는 기본키 측에서 Insert, Delete, Update 연산 중 참조 무결성 제약조건 만족 여부를 검사해야 하는 연산 2가지를 쓰시오.',
    fields: [
      {
        key: 'ans',
        label: '연산 2가지 입력',
        placeholder: '쉼표(,)로 구분하여 모두 입력',
        modelAnswer: 'Delete, Update (삭제, 수정)',
        matchMode: 'keywords',
        keywordGroups: [['delete', '삭제'], ['update', '수정', '변경']]
      }
    ],
    explanation: '참조되는 기본키 측에서는 기존 부모 투플이 지워지거나 기본키가 바뀔 때(`Delete, Update`) 참조 무결성을 검사해야 합니다.'
  },
  {
    id: 33,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-33',
    prompt: 'A, B, C 속성으로 구성된 한 릴레이션에서 A 속성의 도메인은 2개 값, B 속성의 도메인은 3개 값, C 속성의 도메인은 4개 값을 갖는다면 이 릴레이션에 삽입될 수 있는 투플의 최대 개수는 얼마인가?',
    fields: [
      {
        key: 'ans',
        label: '투플의 최대 개수',
        placeholder: '숫자 입력',
        modelAnswer: '24개',
        matchMode: 'exact',
        accepted: ['24', '24개']
      }
    ],
    explanation: '중복 투플이 허용되지 않으므로 2 × 3 × 4 = `24개`가 최대 개수입니다.'
  },
  {
    id: 34,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-34',
    prompt: '대학에서 학생은 교수에게 진로 지도를 받고, 학생들 간에도 멘토링을 실시할 때, 아래 스키마에서 외래키로 선언할 수 있는 속성 4가지를 모두 나열하시오.',
    stimulus: [
      {
        type: 'box',
        text: '학생(학번, 이름, 학과)\n교수(교수ID, 이름, 학과)\n지도(지도교수ID, 참여학생, 내용)\n멘토링(멘토, 멘티, 내용)'
      }
    ],
    fields: [
      {
        key: 'ans',
        label: '외래키 속성 4가지 입력',
        placeholder: '쉼표(,)로 구분하여 모두 입력',
        modelAnswer: '지도교수ID, 참여학생, 멘토, 멘티',
        matchMode: 'keywords',
        keywordGroups: [['지도교수'], ['참여학생'], ['멘토'], ['멘티']]
      }
    ],
    explanation: '`지도교수ID`(→ 교수.교수ID), `참여학생`(→ 학생.학번), `멘토`(→ 학생.학번), `멘티`(→ 학생.학번) 총 4개 속성이 외래키가 됩니다.'
  },
  {
    id: 35,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-37(2)',
    prompt: '공연의 기본키는 공연번호, 좌석의 기본키는 (공연번호, 좌석번호)이며, 예매는 좌석 릴레이션만을 참조한다고 가정할 때, 예매 릴레이션에서 외래키로 선언할 수 있는 속성 집합을 쓰시오.',
    stimulus: [
      {
        type: 'box',
        text: '공연(공연번호(PK), 공연명, 공연일시)\n좌석(공연번호(PK), 좌석번호(PK), 등급)\n예매(예매번호(PK), 공연번호, 좌석번호, 예매자명, 예매일자)'
      }
    ],
    fields: [
      {
        key: 'ans',
        label: '외래키 속성 집합 입력',
        placeholder: '쉼표(,)로 구분하여 모두 입력',
        modelAnswer: '(공연번호, 좌석번호)',
        matchMode: 'keywords',
        keywordGroups: [['공연번호'], ['좌석번호']]
      }
    ],
    explanation: '예매는 좌석의 복합 기본키 `(공연번호, 좌석번호)` 전체를 외래키로 참조해야 합니다.'
  },

  // --- Ch.07 SQL (33문항, Q36 ~ Q68) ---
  {
    id: 36,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-29(1)',
    prompt: '다음 SQL 명령어 중 DDL(데이터 정의어)에 해당하는 것을 모두 고르시오. (기호 또는 명령어 입력)',
    stimulus: [
      { type: 'box', text: 'Ⓐ CREATE   Ⓑ SELECT   Ⓒ DROP   Ⓓ ALTER\nⒺ DELETE   Ⓕ INSERT   Ⓖ UPDATE' }
    ],
    fields: [
      {
        key: 'ans',
        label: 'DDL 명령어 입력',
        placeholder: '쉼표(,)로 구분하여 모두 입력',
        modelAnswer: 'A, C, D (CREATE, DROP, ALTER)',
        matchMode: 'keywords',
        keywordGroups: [['a', 'create'], ['c', 'drop'], ['d', 'alter']]
      }
    ],
    explanation: '테이블 구조를 생성·제거·변경하는 DDL은 `CREATE(A), DROP(C), ALTER(D)`입니다.'
  },
  {
    id: 37,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-29(2)',
    prompt: '다음 SQL 명령어 중 DML(데이터 조작어)에 해당하는 것을 모두 고르시오. (기호 또는 명령어 입력)',
    stimulus: [
      { type: 'box', text: 'Ⓐ CREATE   Ⓑ SELECT   Ⓒ DROP   Ⓓ ALTER\nⒺ DELETE   Ⓕ INSERT   Ⓖ UPDATE' }
    ],
    fields: [
      {
        key: 'ans',
        label: 'DML 명령어 입력',
        placeholder: '쉼표(,)로 구분하여 모두 입력',
        modelAnswer: 'B, E, F, G (SELECT, DELETE, INSERT, UPDATE)',
        matchMode: 'keywords',
        keywordGroups: [['b', 'select'], ['e', 'delete'], ['f', 'insert'], ['g', 'update']]
      }
    ],
    explanation: '데이터를 검색·삭제·삽입·수정하는 DML은 `SELECT(B), DELETE(E), INSERT(F), UPDATE(G)`입니다.'
  },
  {
    id: 38,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-02',
    prompt: '고객 테이블을 생성한 후 주소 속성이 누락되어 테이블 구조를 변경해서 주소 속성을 추가하려고 할 때 사용하는 SQL 명령어는?',
    fields: [
      {
        key: 'ans',
        label: 'SQL 명령어 입력',
        placeholder: 'SQL 키워드 입력',
        modelAnswer: 'ALTER (또는 ALTER TABLE)',
        matchMode: 'exact',
        accepted: ['alter', 'alter table']
      }
    ],
    explanation: '이미 생성된 테이블의 구조를 변경할 때는 `ALTER` (`ALTER TABLE`) 명령어를 사용합니다.'
  },
  {
    id: 39,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-03',
    prompt: '오라클에서 학생 테이블을 참조하는 제약조건과 함께 학생 테이블을 제거하는 SQL 문을 작성하고자 한다. 빈칸에 들어갈 키워드를 쓰시오.',
    stimulus: [
      { type: 'sql', code: 'DROP TABLE 학생 (                    );' }
    ],
    fields: [
      {
        key: 'ans',
        label: '빈칸 키워드 입력',
        placeholder: 'SQL 키워드 입력',
        modelAnswer: 'CASCADE CONSTRAINTS',
        matchMode: 'exact',
        accepted: ['cascade constraints']
      }
    ],
    explanation: '오라클에서 참조 제약조건까지 함께 삭제하며 테이블을 제거할 때는 `CASCADE CONSTRAINTS`를 지정합니다.'
  },
  {
    id: 40,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-04',
    prompt: 'SQL 문을 이용해 테이블을 생성할 때 특정 속성에 대해 가능한 데이터 값의 범위를 지정하거나 제약 조건을 지정하여 데이터 무결성을 유지하기 위해 사용되는 키워드는?',
    fields: [
      {
        key: 'ans',
        label: '키워드 입력',
        placeholder: 'SQL 키워드 입력',
        modelAnswer: 'CHECK',
        matchMode: 'exact',
        accepted: ['check']
      }
    ],
    explanation: '속성 값의 범위나 조건 제약을 지정하는 키워드는 `CHECK`입니다.'
  },
  {
    id: 41,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-05',
    prompt: 'SQL 문을 이용해 테이블을 생성할 때 외래키를 지정하기 위해 사용되는 키워드로 참조 무결성 제약조건과 관련이 있는 것은?',
    fields: [
      {
        key: 'ans',
        label: '키워드 입력',
        placeholder: 'SQL 키워드 입력',
        modelAnswer: 'FOREIGN KEY',
        matchMode: 'exact',
        accepted: ['foreign key', 'foreignkey']
      }
    ],
    explanation: '외래키 지정 키워드는 `FOREIGN KEY`입니다.'
  },
  {
    id: 42,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-16',
    prompt: '아래 외래키 정의 형식에서 CASCADE, SET NULL, NO ACTION, CHECK 중 [ON DELETE / ON UPDATE 옵션]으로 선택할 수 없는 것은?',
    stimulus: [
      { type: 'sql', code: 'FOREIGN KEY (속성_리스트) REFERENCES 테이블_이름(속성_리스트)\n[ON DELETE 옵션] [ON UPDATE 옵션]' }
    ],
    fields: [
      {
        key: 'ans',
        label: '선택할 수 없는 옵션 입력',
        placeholder: 'SQL 키워드 입력',
        modelAnswer: 'CHECK',
        matchMode: 'exact',
        accepted: ['check']
      }
    ],
    explanation: '`ON DELETE / ON UPDATE` 옵션에는 `CASCADE, SET NULL, SET DEFAULT, NO ACTION`만 가능하며 `CHECK`는 사용할 수 없습니다.'
  },
  {
    id: 43,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-06',
    prompt: '집계함수(AVG, SUM, COUNT, MAX) 중 어떠한 데이터 타입에도 사용이 가능한 함수는 무엇인가?',
    fields: [
      {
        key: 'ans',
        label: '집계함수명 입력',
        placeholder: 'SQL 키워드 입력',
        modelAnswer: 'COUNT',
        matchMode: 'exact',
        accepted: ['count', 'count()']
      }
    ],
    explanation: '⚠️ 주의! 문자·날짜·숫자 등 모든 데이터 타입에 공통으로 사용할 수 있는 집계함수는 `COUNT`입니다(`MAX` 아님).'
  },
  {
    id: 44,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-08',
    prompt: 'SQL 문에서 HAVING 키워드와 반드시 함께 사용하는 절은 무엇인가?',
    fields: [
      {
        key: 'ans',
        label: '절 이름 입력',
        placeholder: 'SQL 키워드 입력',
        modelAnswer: 'GROUP BY 절',
        matchMode: 'exact',
        accepted: ['group by', 'group by 절', 'groupby', 'groupby절']
      }
    ],
    explanation: '`HAVING`은 그룹별 조건을 지정하는 키워드이므로 `GROUP BY 절`과 함께 사용합니다.'
  },
  {
    id: 45,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-07',
    prompt: '다음 SQL 문을 실행하면 고객아이디의 ( Ⓐ ) 문자가 T인 고객들의 이름이 출력된다. 빈칸 Ⓐ에 알맞은 말을 쓰시오.',
    stimulus: [
      { type: 'sql', code: "SELECT 고객명 FROM 고객 WHERE 고객아이디 LIKE '_T%';" }
    ],
    fields: [
      {
        key: 'ans',
        label: 'Ⓐ 빈칸 (몇 번째 문자인지)',
        placeholder: '정답 입력',
        modelAnswer: '두 번째',
        matchMode: 'exact',
        accepted: ['두 번째', '두번째', '2번째', '2', '둘째']
      }
    ],
    explanation: "`_`는 임의의 한 글자를 의미하므로 `'_T%'`는 고객아이디의 `두 번째` 문자가 T인 고객을 검색합니다."
  },
  {
    id: 46,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-09',
    prompt: '고객 테이블에서 주소가 널 값이 아닌 모든 고객의 이름을 검색하기 위한 SQL 문의 빈칸에 적합한 조건을 쓰시오.',
    stimulus: [
      { type: 'sql', code: 'SELECT 고객이름 FROM 고객 WHERE (                 );' }
    ],
    fields: [
      {
        key: 'ans',
        label: '빈칸 조건 입력',
        placeholder: 'SQL 키워드 / 구문 입력',
        modelAnswer: '주소 IS NOT NULL',
        matchMode: 'exact',
        accepted: ['주소 is not null', '주소isnotnull']
      }
    ],
    explanation: 'NULL이 아닌 조건은 `!= NULL`이 아니라 반드시 `주소 IS NOT NULL`로 작성해야 합니다.'
  },
  {
    id: 47,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-10, 24',
    prompt: '다음 SQL 문을 실행하면 대출 테이블의 구조는 남아 있고, 저장된 모든 ( Ⓐ )만 삭제된다. 빈칸 Ⓐ에 알맞은 용어를 쓰시오.',
    stimulus: [
      { type: 'sql', code: 'DELETE FROM 대출;' }
    ],
    fields: [
      {
        key: 'ans',
        label: 'Ⓐ 빈칸 입력',
        placeholder: '정답 입력',
        modelAnswer: '투플 (저장된 모든 투플)',
        matchMode: 'exact',
        accepted: ['투플', '튜플', '모든 투플', '모든 튜플', '행', '레코드', '데이터']
      }
    ],
    explanation: 'WHERE 절 없는 `DELETE` 문은 테이블 구조(DROP TABLE과 다름)는 그대로 두고 저장된 모든 `투플`만 삭제합니다.'
  },
  {
    id: 48,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-23',
    prompt: '다음 SQL 문을 실행하면 급여 테이블의 ( Ⓐ )에 대해 기본급이 5% 인상된다. 빈칸 Ⓐ에 알맞은 말을 쓰시오.',
    stimulus: [
      { type: 'sql', code: 'UPDATE 급여 SET 기본급 = 기본급 * 1.05;' }
    ],
    fields: [
      {
        key: 'ans',
        label: 'Ⓐ 빈칸 입력',
        placeholder: '정답 입력',
        modelAnswer: '모든 투플 (전체 투플)',
        matchMode: 'exact',
        accepted: ['모든 투플', '모든 튜플', '전체 투플', '전체 튜플', '모든 행', '전체 행', '전체 직원', '모든 직원']
      }
    ],
    explanation: 'WHERE 절이 생략된 `UPDATE` 문은 테이블에 있는 `모든 투플`을 수정합니다.'
  },
  {
    id: 49,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-11',
    prompt: "제품(제품코드, 제품명, 가격, 제조일자) 테이블에 '제품코드 100, 제품명 깨끗세제, 가격 5000'인 투플을 삽입하는 SQL 문의 빈칸 Ⓐ, Ⓑ를 채우시오.",
    stimulus: [
      { type: 'sql', code: "( Ⓐ ) 제품(제품코드, 제품명, 가격) ( Ⓑ ) (100, '깨끗세제', 5000);" }
    ],
    fields: [
      {
        key: 'a',
        label: 'Ⓐ 빈칸 키워드',
        placeholder: 'SQL 키워드 입력',
        modelAnswer: 'INSERT INTO',
        matchMode: 'exact',
        accepted: ['insert into', 'insertinto']
      },
      {
        key: 'b',
        label: 'Ⓑ 빈칸 키워드',
        placeholder: 'SQL 키워드 입력',
        modelAnswer: 'VALUES',
        matchMode: 'exact',
        accepted: ['values']
      }
    ],
    explanation: '데이터 삽입은 `INSERT INTO 테이블(속성리스트) VALUES (값리스트);` 형식을 사용합니다.'
  },
  {
    id: 50,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-12',
    prompt: '다음 UPDATE 문의 빈칸 Ⓐ, Ⓑ에 적합한 키워드를 쓰시오.',
    stimulus: [
      { type: 'sql', code: "UPDATE 학생 ( Ⓐ ) 점수 = 점수 + 5 ( Ⓑ ) 성명 = '홍길동';" }
    ],
    fields: [
      {
        key: 'a',
        label: 'Ⓐ 빈칸 키워드',
        placeholder: 'SQL 키워드 입력',
        modelAnswer: 'SET',
        matchMode: 'exact',
        accepted: ['set']
      },
      {
        key: 'b',
        label: 'Ⓑ 빈칸 키워드',
        placeholder: 'SQL 키워드 입력',
        modelAnswer: 'WHERE',
        matchMode: 'exact',
        accepted: ['where']
      }
    ],
    explanation: '`UPDATE 테이블 SET 변경내용 WHERE 조건;` 순서로 작성합니다.'
  },
  {
    id: 51,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-13',
    prompt: '아래 두 SQL 문이 동일한 결과 테이블을 반환하도록 빈칸 Ⓐ, Ⓑ에 들어갈 키워드를 쓰시오.',
    stimulus: [
      {
        type: 'sql',
        code: `-- 기존 조인
SELECT 학생.이름, 학과.이름
FROM 학생, 학과
WHERE 학생.중간성적 >= 50 AND 학생.소속학과 = 학과.학과번호;

-- 표준 조인 변환
SELECT 학생.이름, 학과.이름
FROM 학생 ( Ⓐ ) 학과 ( Ⓑ ) 학생.소속학과 = 학과.학과번호
WHERE 학생.중간성적 >= 50;`
      }
    ],
    fields: [
      {
        key: 'a',
        label: 'Ⓐ 빈칸',
        placeholder: 'SQL 키워드 입력',
        modelAnswer: 'INNER JOIN',
        matchMode: 'exact',
        accepted: ['inner join', 'join']
      },
      {
        key: 'b',
        label: 'Ⓑ 빈칸',
        placeholder: 'SQL 키워드 입력',
        modelAnswer: 'ON',
        matchMode: 'exact',
        accepted: ['on']
      }
    ],
    explanation: '표준 내부 조인은 `FROM 테이블1 INNER JOIN 테이블2 ON 조인조건`으로 작성합니다.'
  },
  {
    id: 52,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-14',
    prompt: '다음 사원 테이블에서 아래 SQL 문을 실행했을 때 출력되는 성명을 모두 쓰시오.',
    stimulus: [
      {
        type: 'tables',
        tables: [
          {
            title: '사원 테이블',
            headers: ['사원번호', '성명', '소속부서'],
            rows: [
              ['25', '김미라', '총무과'],
              ['56', '박이준', '자재과'],
              ['23', '이형주', '자재과'],
              ['43', '오형우', '총무과']
            ]
          }
        ]
      },
      { type: 'sql', code: "SELECT 성명 FROM 사원\nWHERE 소속부서 = (SELECT 소속부서 FROM 사원 WHERE 성명 = '오형우');" }
    ],
    fields: [
      {
        key: 'ans',
        label: '출력되는 성명 모두 입력',
        placeholder: '쉼표(,)로 구분하여 모두 입력',
        modelAnswer: '김미라, 오형우',
        matchMode: 'keywords',
        keywordGroups: [['김미라'], ['오형우']]
      }
    ],
    explanation: "오형우의 소속부서가 `'총무과'`이므로 총무과 소속 사원인 `김미라, 오형우`가 모두 출력됩니다."
  },
  {
    id: 53,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-17',
    prompt: '다음 회원 테이블에서 `SELECT COUNT(*) FROM 회원;`을 실행했을 때 출력되는 결과 값은 얼마인가?',
    stimulus: [
      {
        type: 'tables',
        tables: [
          {
            title: '회원 테이블',
            headers: ['회원번호', '회원이름', '등급', '나이'],
            rows: [
              ['M001', '김하늘', '일반', '21'],
              ['M002', '이서준', '우수', '25'],
              ['M003', '박지민', '일반', 'NULL'],
              ['M004', '최유진', '우수', '31']
            ]
          }
        ]
      }
    ],
    fields: [
      {
        key: 'ans',
        label: 'COUNT(*) 결과',
        placeholder: '숫자 입력',
        modelAnswer: '4',
        matchMode: 'exact',
        accepted: ['4', '4명', '4개']
      }
    ],
    explanation: '`COUNT(*)`는 NULL 값 포함 여부와 상관없이 전체 행 수를 세므로 `4`가 출력됩니다.'
  },
  {
    id: 54,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-17',
    prompt: '다음 회원 테이블에서 `SELECT COUNT(나이) FROM 회원;`을 실행했을 때 출력되는 결과 값은 얼마인가?',
    stimulus: [
      {
        type: 'tables',
        tables: [
          {
            title: '회원 테이블',
            headers: ['회원번호', '회원이름', '등급', '나이'],
            rows: [
              ['M001', '김하늘', '일반', '21'],
              ['M002', '이서준', '우수', '25'],
              ['M003', '박지민', '일반', 'NULL'],
              ['M004', '최유진', '우수', '31']
            ]
          }
        ]
      }
    ],
    fields: [
      {
        key: 'ans',
        label: 'COUNT(나이) 결과',
        placeholder: '숫자 입력',
        modelAnswer: '3',
        matchMode: 'exact',
        accepted: ['3', '3명', '3개']
      }
    ],
    explanation: '`COUNT(속성)`은 NULL 값을 제외하고 세므로 M003을 제외한 `3`이 출력됩니다.'
  },
  {
    id: 55,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-20',
    prompt: '다음 객실 테이블과 예약 테이블에 대해 아래 SQL 문을 실행했을 때 결과 테이블의 투플 수는 몇 개인가?',
    stimulus: [
      {
        type: 'tables',
        tables: [
          {
            title: '객실 테이블',
            headers: ['객실번호', '객실유형'],
            rows: [
              ['R101', '스탠다드'],
              ['R102', '디럭스'],
              ['R103', '스위트']
            ]
          },
          {
            title: '예약 테이블',
            headers: ['예약번호', '객실번호', '투숙객명'],
            rows: [
              ['B001', 'R101', '정소민'],
              ['B002', 'R101', '강민재'],
              ['B003', 'R102', '윤서연']
            ]
          }
        ]
      },
      { type: 'sql', code: 'SELECT 객실.객실번호, 객실.객실유형, 예약.예약번호\nFROM 객실 LEFT OUTER JOIN 예약 ON 객실.객실번호 = 예약.객실번호;' }
    ],
    fields: [
      {
        key: 'ans',
        label: '결과 투플 수',
        placeholder: '숫자 입력',
        modelAnswer: '4개',
        matchMode: 'exact',
        accepted: ['4', '4개']
      }
    ],
    explanation: '`LEFT OUTER JOIN`이므로 예약이 없는 `R103`도 결과에 포함되어 총 `4개`입니다.'
  },
  {
    id: 56,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-21',
    prompt: '어떤 동아리에도 가입하지 않은 학생의 이름을 검색하려고 한다. 빈칸에 알맞은 연산자를 쓰시오.',
    stimulus: [
      { type: 'sql', code: 'SELECT 이름 FROM 학생\nWHERE (            ) (SELECT * FROM 가입 WHERE 학생.학번 = 가입.학번);' }
    ],
    fields: [
      {
        key: 'ans',
        label: '빈칸 연산자',
        placeholder: 'SQL 키워드 입력',
        modelAnswer: 'NOT EXISTS',
        matchMode: 'exact',
        accepted: ['not exists', 'notexists']
      }
    ],
    explanation: '부속 질의에 해당하는 행이 하나도 존재하지 않는 학생을 찾을 때는 `NOT EXISTS`를 사용합니다.'
  },
  {
    id: 57,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-25',
    prompt: '오프라인 강좌의 모든 수강료보다 비싼 온라인 강좌의 강좌명과 수강료를 검색하려고 한다. 빈칸에 알맞은 연산자를 쓰시오.',
    stimulus: [
      { type: 'sql', code: "SELECT 강좌명, 수강료 FROM 강좌\nWHERE 운영방식 = '온라인' AND 수강료 > (     ) (SELECT 수강료 FROM 강좌 WHERE 운영방식 = '오프라인');" }
    ],
    fields: [
      {
        key: 'ans',
        label: '빈칸 연산자',
        placeholder: 'SQL 키워드 입력',
        modelAnswer: 'ALL',
        matchMode: 'exact',
        accepted: ['all']
      }
    ],
    explanation: '모든 값보다 커야 하는 조건은 `> ALL` 연산자를 사용합니다.'
  },
  {
    id: 58,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-22',
    prompt: '다음 직원 테이블에서 아래 SQL 문을 실행했을 때 가장 먼저 출력되는 직원은 누구인가?',
    stimulus: [
      {
        type: 'tables',
        tables: [
          {
            title: '직원 테이블',
            headers: ['직원번호', '직원이름', '부서명', '근무연수'],
            rows: [
              ['E001', '김도윤', '인사팀', '3'],
              ['E002', '이민서', '개발팀', '5'],
              ['E003', '박서준', '개발팀', '2'],
              ['E004', '최하은', '기획팀', '7']
            ]
          }
        ]
      },
      { type: 'sql', code: 'SELECT 직원이름 FROM 직원 ORDER BY 부서명 DESC, 근무연수 ASC;' }
    ],
    fields: [
      {
        key: 'ans',
        label: '직원이름 입력',
        placeholder: '정답 입력',
        modelAnswer: '김도윤',
        matchMode: 'exact',
        accepted: ['김도윤']
      }
    ],
    explanation: '`부서명 DESC` 내림차순이면 `인사팀`(ㅇ)이 가장 먼저 오므로 `김도윤`이 첫 번째로 출력됩니다.'
  },
  {
    id: 59,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-26',
    prompt: 'SELECT ~ FROM ~ WHERE ~ GROUP BY ~ HAVING ~ ORDER BY ~ 구문에서 논리적으로 가장 먼저 처리되는 절은 무엇인가?',
    fields: [
      {
        key: 'ans',
        label: '절 이름 입력',
        placeholder: 'SQL 키워드 입력',
        modelAnswer: 'FROM 절',
        matchMode: 'exact',
        accepted: ['from', 'from 절', 'from절']
      }
    ],
    explanation: 'SELECT 문의 논리적 실행 순서는 `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`이므로 `FROM 절`이 가장 먼저 처리됩니다.'
  },
  {
    id: 60,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-28',
    prompt: '다음 SQL 문을 실행한 뒤 마지막 DELETE 문을 성공적으로 실행했을 때, 사원 테이블의 카디널리티(투플 수)는 얼마인가?',
    stimulus: [
      {
        type: 'sql',
        code: `CREATE TABLE 부서 (
  부서코드 CHAR(3) NOT NULL,
  부서명 VARCHAR(10),
  PRIMARY KEY(부서코드)
);
CREATE TABLE 사원 (
  사원번호 INT NOT NULL,
  소속부서 CHAR(3),
  PRIMARY KEY(사원번호),
  FOREIGN KEY(소속부서) REFERENCES 부서(부서코드) ON DELETE CASCADE
);
INSERT INTO 부서 VALUES ('P1', '개발부');
INSERT INTO 부서 VALUES ('P2', '홍보부');
INSERT INTO 사원 VALUES (100, 'P1');
INSERT INTO 사원 VALUES (200, 'P2');
INSERT INTO 사원 VALUES (300, 'P2');

DELETE FROM 부서 WHERE 부서코드 = 'P2';`
      }
    ],
    fields: [
      {
        key: 'ans',
        label: '사원 테이블 카디널리티',
        placeholder: '숫자 입력',
        modelAnswer: '1',
        matchMode: 'exact',
        accepted: ['1', '1개']
      }
    ],
    explanation: '`ON DELETE CASCADE` 때문에 `P2` 삭제 시 사원 `200`, `300`도 연쇄 삭제되어 사원 `100` 1개만 남습니다.'
  },
  {
    id: 61,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-30',
    prompt: '다음 관계 대수를 SQL 문으로 바꿀 때 빈칸 Ⓐ, Ⓑ에 알맞은 내용을 쓰시오.',
    stimulus: [
      { type: 'algebra', text: "π<sub>도서명, 가격</sub>(σ<sub>출판사='한빛' ∧ 재고량≥50</sub>(도서))" },
      { type: 'sql', code: "SELECT ( Ⓐ ) FROM 도서 WHERE 출판사 = '한빛' ( Ⓑ ) 재고량 >= 50;" }
    ],
    fields: [
      {
        key: 'a',
        label: 'Ⓐ 빈칸 (검색할 속성)',
        placeholder: '쉼표(,)로 구분하여 모두 입력',
        modelAnswer: '도서명, 가격',
        matchMode: 'keywords',
        keywordGroups: [['도서명'], ['가격']]
      },
      {
        key: 'b',
        label: 'Ⓑ 빈칸 (논리 연산자)',
        placeholder: 'SQL 키워드 입력',
        modelAnswer: 'AND',
        matchMode: 'exact',
        accepted: ['and']
      }
    ],
    explanation: "π(프로젝트)는 `SELECT 도서명, 가격`, ∧(논리곱)는 `AND`로 바꿉니다. ⚠️ `출판사 = '한빛'` 뒤에 쉼표(`,`)를 쓰지 않도록 주의하세요."
  },
  {
    id: 62,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-31(1)',
    prompt: '제품 테이블에 제조업체가 대한식품인 제품 50개, 민국푸드인 제품 30개, 한빛제과인 제품 50개가 저장되어 있을 때, 아래 SQL 문의 실행 결과 투플 수는 얼마인가?',
    stimulus: [
      { type: 'sql', code: 'SELECT 제조업체 FROM 제품;' }
    ],
    fields: [
      {
        key: 'ans',
        label: '투플 수 입력',
        placeholder: '숫자 입력',
        modelAnswer: '130',
        matchMode: 'exact',
        accepted: ['130', '130개']
      }
    ],
    explanation: '`DISTINCT`가 없으므로 중복을 포함해 전체 50 + 30 + 50 = `130`개 투플이 반환됩니다.'
  },
  {
    id: 63,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-31(2)',
    prompt: '제품 테이블에 제조업체가 대한식품인 제품 50개, 민국푸드인 제품 30개, 한빛제과인 제품 50개가 저장되어 있을 때, 아래 SQL 문의 실행 결과 투플 수는 얼마인가?',
    stimulus: [
      { type: 'sql', code: 'SELECT DISTINCT 제조업체 FROM 제품;' }
    ],
    fields: [
      {
        key: 'ans',
        label: '투플 수 입력',
        placeholder: '숫자 입력',
        modelAnswer: '3',
        matchMode: 'exact',
        accepted: ['3', '3개']
      }
    ],
    explanation: '`DISTINCT` 키워드로 제조업체 중복이 제거되므로 `3`개(대한식품, 민국푸드, 한빛제과)가 반환됩니다.'
  },
  {
    id: 64,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-32(1)',
    prompt: '학생 테이블에 최대 20글자 가변 길이 문자열 타입의 연락처 속성을 추가하는 SQL 문의 빈칸 Ⓐ, Ⓑ를 채우시오.',
    stimulus: [
      { type: 'sql', code: '( Ⓐ ) TABLE 학생 ( Ⓑ ) 연락처 VARCHAR(20);' }
    ],
    fields: [
      {
        key: 'a',
        label: 'Ⓐ 빈칸 키워드',
        placeholder: 'SQL 키워드 입력',
        modelAnswer: 'ALTER',
        matchMode: 'exact',
        accepted: ['alter']
      },
      {
        key: 'b',
        label: 'Ⓑ 빈칸 키워드',
        placeholder: 'SQL 키워드 입력',
        modelAnswer: 'ADD',
        matchMode: 'exact',
        accepted: ['add']
      }
    ],
    explanation: '속성 추가는 `ALTER TABLE 테이블명 ADD 속성명 데이터타입;` 형식으로 작성합니다.'
  },
  {
    id: 65,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-32(3)',
    prompt: '다음 학생 테이블에서 아래 SQL 문을 실행했을 때 가장 먼저 출력되는 학생의 이름은?',
    stimulus: [
      {
        type: 'tables',
        tables: [
          {
            title: '학생 테이블',
            headers: ['학번', '이름', '학점', '학과'],
            rows: [
              ['101', '이진아', '3.5', '컴퓨터공학과'],
              ['102', '양기섭', '4.1', '컴퓨터공학과'],
              ['103', '박수정', '3.7', '호텔관광경영학과'],
              ['104', '홍민호', '2.8', '호텔관광경영학과'],
              ['105', '오연주', '3.2', '호텔관광경영학과'],
              ['106', '김우리', '2.5', '건축학과'],
              ['107', '조유근', '4.3', '건축학과']
            ]
          }
        ]
      },
      { type: 'sql', code: 'SELECT 이름 FROM 학생 ORDER BY 학과 DESC, 학점 ASC;' }
    ],
    fields: [
      {
        key: 'ans',
        label: '학생 이름 입력',
        placeholder: '정답 입력',
        modelAnswer: '홍민호',
        matchMode: 'exact',
        accepted: ['홍민호']
      }
    ],
    explanation: '`학과 DESC` 내림차순에서 `호텔관광경영학과`(ㅎ)가 최상단이고, 그중 `학점 ASC` 최저점(2.8)은 `홍민호`입니다.'
  },
  {
    id: 66,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-32(4)',
    prompt: '김우리 학생과 같은 학과에 속한 학생들의 평균 학점을 검색하려고 한다. 빈칸 Ⓐ에 들어갈 집계함수를 쓰시오.',
    stimulus: [
      { type: 'sql', code: "SELECT ( Ⓐ )(학점) AS 평균학점\nFROM 학생\nWHERE 학과 = (SELECT 학과 FROM 학생 WHERE 이름 = '김우리');" }
    ],
    fields: [
      {
        key: 'ans',
        label: '집계함수명 입력',
        placeholder: 'SQL 키워드 입력',
        modelAnswer: 'AVG',
        matchMode: 'exact',
        accepted: ['avg']
      }
    ],
    explanation: '평균을 계산하는 SQL 집계함수는 `AVG`입니다.'
  },
  {
    id: 67,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-34(4)',
    prompt: "학생과 수강 테이블에서 과목번호가 'A003'인 과목을 수강하지 않는 학생을 검색하려 한다. 빈칸에 알맞은 연산자를 쓰시오.",
    stimulus: [
      { type: 'sql', code: "SELECT 이름, 학년 FROM 학생\nWHERE 학번 (          ) (SELECT 학번 FROM 수강 WHERE 과목번호 = 'A003');" }
    ],
    fields: [
      {
        key: 'ans',
        label: '빈칸 연산자',
        placeholder: 'SQL 키워드 입력',
        modelAnswer: 'NOT IN',
        matchMode: 'exact',
        accepted: ['not in', 'notin']
      }
    ],
    explanation: "`A003`을 수강한 학번 집합에 포함되지 않는 학생을 찾아야 하므로 `NOT IN`을 사용합니다."
  },
  {
    id: 68,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-35(6)',
    prompt: '연체 테이블에서 연체일수가 10일 이상인 연체 건에 대해 연체료를 1,000원씩 추가하려 한다. 빈칸 Ⓐ, Ⓑ를 채우시오.',
    stimulus: [
      { type: 'sql', code: 'UPDATE 연체 SET 연체료 = ( Ⓐ ) WHERE 연체일수 ( Ⓑ ) 10;' }
    ],
    fields: [
      {
        key: 'a',
        label: 'Ⓐ 빈칸 (연체료 증가 수식)',
        placeholder: '수식 입력',
        modelAnswer: '연체료 + 1000',
        matchMode: 'exact',
        accepted: ['연체료 + 1000', '연체료+1000', '연체료 + 1,000']
      },
      {
        key: 'b',
        label: 'Ⓑ 빈칸 (10일 이상 비교 연산자)',
        placeholder: '비교 연산자 입력',
        modelAnswer: '>=',
        matchMode: 'exact',
        accepted: ['>=', '≥']
      }
    ],
    explanation: '기존 연체료에 1,000을 더해야 하므로 `연체료 + 1000`, 10일 이상은 `>=`를 사용합니다.'
  },

  // --- Ch.09 데이터베이스 설계 (12문항, Q69 ~ Q80) ---
  {
    id: 69,
    part: 'PART 2',
    type: 'short',
    ch: '09',
    source: 'Ch09-01',
    prompt: '다음은 데이터베이스를 설계하기 위한 5단계이다. 순서대로 기호(또는 단계명)를 나열하시오.',
    stimulus: [
      { type: 'box', text: 'Ⓐ 구현   Ⓑ 논리적 설계   Ⓒ 개념적 설계   Ⓓ 요구 사항 분석   Ⓔ 물리적 설계' }
    ],
    fields: [
      {
        key: 'ans',
        label: '설계 순서 (기호 또는 단계명)',
        placeholder: '기호 또는 단계명을 순서대로 입력',
        modelAnswer: 'D-C-B-E-A (요구 사항 분석 → 개념적 설계 → 논리적 설계 → 물리적 설계 → 구현)',
        matchMode: 'exact',
        accepted: [
          'd-c-b-e-a',
          'd c b e a',
          'dcbea',
          '요구 사항 분석 개념적 설계 논리적 설계 물리적 설계 구현',
          '요구사항분석 개념적설계 논리적설계 물리적설계 구현'
        ]
      }
    ],
    explanation: '데이터베이스 설계 5단계: `요구 사항 분석(D) → 개념적 설계(C) → 논리적 설계(B) → 물리적 설계(E) → 구현(A)`.'
  },
  {
    id: 70,
    part: 'PART 2',
    type: 'short',
    ch: '09',
    source: 'Ch09-02',
    prompt: '다음 보기 중 데이터베이스를 설계할 때 고려할 사항으로 적합하지 않은 것을 고르시오.',
    stimulus: [
      { type: 'box', text: '데이터 무결성,   데이터 일관성,   데이터 보안성,   데이터 종속성' }
    ],
    fields: [
      {
        key: 'ans',
        label: '적합하지 않은 항목 입력',
        placeholder: '정답 입력',
        modelAnswer: '데이터 종속성',
        matchMode: 'exact',
        accepted: ['데이터 종속성', '데이터종속성', '종속성']
      }
    ],
    explanation: '데이터베이스는 무결성·일관성·보안성·독립성을 유지해야 하며, `데이터 종속성`은 피해야 합니다.'
  },
  {
    id: 71,
    part: 'PART 2',
    type: 'short',
    ch: '09',
    source: 'Ch09-02',
    prompt: '데이터베이스 설계 시 응용 프로그램의 영향을 최소화하기 위해 데이터 종속성이 아닌 무엇을 유지하도록 설계해야 하는가?',
    fields: [
      {
        key: 'ans',
        label: '정답 입력',
        placeholder: '정답 입력',
        modelAnswer: '데이터 독립성',
        matchMode: 'exact',
        accepted: ['데이터 독립성', '데이터독립성', '독립성']
      }
    ],
    explanation: '데이터베이스 설계의 핵심 목표 중 하나는 `데이터 독립성` 유지입니다.'
  },
  {
    id: 72,
    part: 'PART 2',
    type: 'short',
    ch: '09',
    source: 'Ch09-03',
    prompt: '데이터베이스를 저장 장치에 실제로 저장하기 위한 저장 레코드 형식과 인덱스 구조를 설계하고, 접근 경로 등을 결정하는 데이터베이스 설계 단계는 무엇인가?',
    fields: [
      {
        key: 'ans',
        label: '설계 단계 입력',
        placeholder: '정답 입력',
        modelAnswer: '물리적 설계',
        matchMode: 'exact',
        accepted: ['물리적 설계', '물리적설계', '물리 설계', '물리적 설계 단계']
      }
    ],
    explanation: '저장 레코드 형식, 인덱스 구조, 접근 경로 등을 결정하는 단계는 `물리적 설계`입니다.'
  },
  {
    id: 73,
    part: 'PART 2',
    type: 'short',
    ch: '09',
    source: 'Ch09-04, 06',
    prompt: '요구 사항 분석 단계에서 파악한 내용을 DBMS에 독립적인 E-R 다이어그램으로 표현하는 데이터베이스 설계 단계는 무엇인가?',
    fields: [
      {
        key: 'ans',
        label: '설계 단계 입력',
        placeholder: '정답 입력',
        modelAnswer: '개념적 설계',
        matchMode: 'exact',
        accepted: ['개념적 설계', '개념적설계', '개념 설계', '개념적 설계 단계']
      }
    ],
    explanation: 'DBMS에 독립적인 개념적 스키마(E-R 다이어그램)를 만드는 단계는 `개념적 설계`입니다.'
  },
  {
    id: 74,
    part: 'PART 2',
    type: 'short',
    ch: '09',
    source: 'Ch09-04, 05',
    prompt: '개념적 설계 단계에서 만들어진 개념적 구조로부터 특정 목표 DBMS가 처리할 수 있는 스키마를 생성하는 데이터베이스 설계 단계는 무엇인가?',
    fields: [
      {
        key: 'ans',
        label: '설계 단계 입력',
        placeholder: '정답 입력',
        modelAnswer: '논리적 설계',
        matchMode: 'exact',
        accepted: ['논리적 설계', '논리적설계', '논리 설계', '논리적 설계 단계']
      }
    ],
    explanation: '목표 DBMS에 적합한 릴레이션 스키마 등을 생성하는 단계는 `논리적 설계`입니다.'
  },
  {
    id: 75,
    part: 'PART 2',
    type: 'short',
    ch: '09',
    source: 'Ch09-07',
    prompt: '다음 E-R 다이어그램을 관계 데이터 모델로 변환하려 한다. 독립적인 릴레이션으로 표현해야만 하는 것을 모두 쓰시오.',
    stimulus: [
      {
        type: 'er',
        nodes: [
          { kind: 'entity', text: 'A' },
          { kind: 'card', text: '— (1) —' },
          { kind: 'rel', text: 'R1' },
          { kind: 'card', text: '— (n) —' },
          { kind: 'entity', text: 'B' },
          { kind: 'card', text: '— (n) —' },
          { kind: 'rel', text: 'R2' },
          { kind: 'card', text: '— (m) —' },
          { kind: 'entity', text: 'C' }
        ]
      }
    ],
    fields: [
      {
        key: 'ans',
        label: '독립적인 릴레이션으로 표현해야 하는 항목 모두 입력',
        placeholder: '쉼표(,)로 구분하여 모두 입력',
        modelAnswer: 'A, B, C, R2',
        matchMode: 'keywords',
        keywordGroups: [['a'], ['b'], ['c'], ['r2']]
      }
    ],
    explanation: '개체 `A, B, C`와 다대다(n:m) 관계인 `R2`만 독립적인 릴레이션으로 표현합니다(`1:n` 관계 R1은 B에 외래키로 통합).'
  },
  {
    id: 76,
    part: 'PART 2',
    type: 'short',
    ch: '09',
    source: 'Ch09-09',
    prompt: '다음 요구 사항을 릴레이션 스키마로 설계할 때, 학생 릴레이션에 추가되는 두 외래키 속성 Ⓐ, Ⓑ를 쓰시오.',
    stimulus: [
      {
        type: 'list',
        items: [
          '기본 속성: 학생(학번, 이름), 교수(교수ID, 이름)',
          '1, 2학년 학생은 교수로부터 지도를 받는다 (교수 : 학생 = 1 : N, 관계 속성: 지도내용).',
          '멘티인 1학년 학생이 멘토인 2학년 학생으로부터 조언을 받는다 (멘토 : 멘티 = 1 : N, 관계 속성: 멘토링내용).'
        ]
      },
      { type: 'box', text: '학생(학번, 이름, ( Ⓐ ), 지도내용, ( Ⓑ ), 멘토링내용)' }
    ],
    fields: [
      {
        key: 'a',
        label: 'Ⓐ 빈칸 (교수 지도 외래키)',
        placeholder: '속성명 입력',
        modelAnswer: '지도교수ID',
        matchMode: 'exact',
        accepted: ['지도교수id', '교수id', '지도교수']
      },
      {
        key: 'b',
        label: 'Ⓑ 빈칸 (학생 멘토링 외래키)',
        placeholder: '속성명 입력',
        modelAnswer: '멘토학번',
        matchMode: 'exact',
        accepted: ['멘토학번', '멘토', '멘토id']
      }
    ],
    explanation: '두 1:N 관계 모두에서 N측이 학생이므로 학생 릴레이션에 `지도교수ID`와 `멘토학번`이 들어갑니다.'
  },
  {
    id: 77,
    part: 'PART 2',
    type: 'short',
    ch: '09',
    source: 'Ch09-10',
    prompt: "직원(사번, 이름, 부서번호 FK)과 부서(번호, 부서명) 테이블 데이터가 아래와 같을 때, 부서와 직원 간의 '관리' 관계는 부서에서 직원 쪽으로 몇 대 몇 관계인가?",
    stimulus: [
      {
        type: 'tables',
        tables: [
          {
            title: '직원 릴레이션',
            headers: ['사번', '이름', '부서번호'],
            rows: [
              ['111', '박영수', '2'],
              ['222', '김창식', '1'],
              ['333', '이민수', '2'],
              ['444', '최종호', '2'],
              ['555', '민지혜', '3']
            ]
          },
          {
            title: '부서 릴레이션',
            headers: ['번호', '부서명'],
            rows: [
              ['1', '총무부'],
              ['2', '개발실'],
              ['3', '영업부']
            ]
          }
        ]
      }
    ],
    fields: [
      {
        key: 'ans',
        label: '매핑 카디널리티 입력',
        placeholder: '카디널리티 입력',
        modelAnswer: '1:N',
        matchMode: 'exact',
        accepted: ['1:n', '1 : n', '일대다', '1:다', '부서에서 직원 쪽으로 1:n 관계', '부서에서 직원 쪽으로 1:n']
      }
    ],
    explanation: '개발실(2번 부서)에 여러 직원(박영수, 이민수, 최종호)이 소속되어 있으므로 부서에서 직원 쪽으로 `1:N` 관계입니다.'
  },
  {
    id: 78,
    part: 'PART 2',
    type: 'short',
    ch: '09',
    source: 'Ch09-11',
    prompt: '다음 요구 사항에서 개체(Entity)로 가장 적절한 것 2가지를 쓰시오.',
    stimulus: [
      {
        type: 'box',
        text: '• 도서관에서는 회원과 도서를 관리한다.\n• 회원은 회원번호, 이름, 연락처를 가지고, 도서는 도서번호, 도서명, 출판사를 가진다.\n• 대출이 발생하면 대출일자와 반납예정일을 저장한다.'
      }
    ],
    fields: [
      {
        key: 'ans',
        label: '개체 2가지 입력',
        placeholder: '쉼표(,)로 구분하여 모두 입력',
        modelAnswer: '회원, 도서',
        matchMode: 'keywords',
        keywordGroups: [['회원'], ['도서']]
      }
    ],
    explanation: '도서관에서 독립적으로 관리되는 핵심 개체는 `회원, 도서`입니다.'
  },
  {
    id: 79,
    part: 'PART 2',
    type: 'short',
    ch: '09',
    source: 'Ch09-12',
    prompt: '다음 요구 사항에서 관계의 속성으로 가장 적절한 것 2가지를 쓰시오.',
    stimulus: [
      {
        type: 'box',
        text: '• 학생은 여러 과목을 수강할 수 있고, 하나의 과목은 여러 학생이 수강할 수 있다.\n• 학생이 과목을 수강하면 수강학기와 성적을 저장한다.'
      }
    ],
    fields: [
      {
        key: 'ans',
        label: '관계의 속성 2가지 입력',
        placeholder: '쉼표(,)로 구분하여 모두 입력',
        modelAnswer: '수강학기, 성적',
        matchMode: 'keywords',
        keywordGroups: [['수강학기'], ['성적']]
      }
    ],
    explanation: '학생이 과목을 수강할 때 발생하는 관계의 속성은 `수강학기, 성적`입니다.'
  },
  {
    id: 80,
    part: 'PART 2',
    type: 'short',
    ch: '09',
    source: 'Ch09-13',
    prompt: '다음 설명을 읽고 직원과 부서의 참여 특성(필수 또는 선택) 빈칸 Ⓐ, Ⓑ를 채우시오.',
    stimulus: [
      {
        type: 'box',
        text: '• 직원은 반드시 하나의 부서에 소속되어야 한다. → 직원은 ( Ⓐ ) 참여\n• 신설 부서에는 아직 소속 직원이 없을 수도 있다. → 부서는 ( Ⓑ ) 참여'
      }
    ],
    fields: [
      {
        key: 'a',
        label: 'Ⓐ 빈칸 (직원의 참여 특성)',
        placeholder: '필수 또는 선택 입력',
        modelAnswer: '필수 참여',
        matchMode: 'exact',
        accepted: ['필수', '필수 참여', '필수참여']
      },
      {
        key: 'b',
        label: 'Ⓑ 빈칸 (부서의 참여 특성)',
        placeholder: '필수 또는 선택 입력',
        modelAnswer: '선택 참여',
        matchMode: 'exact',
        accepted: ['선택', '선택 참여', '선택참여']
      }
    ],
    explanation: '직원은 반드시 소속되어야 하므로 `필수 참여`, 신설 부서는 직원이 없을 수 있으므로 `선택 참여`입니다.'
  }
];

window.CONCEPT_NOTES = [
  // --- Ch.05 (5 cards) ---
  {
    id: 'c05-1',
    ch: '05',
    badge: 'Ch.05 · 01',
    title: '릴레이션 기본 용어 & 스키마 vs 인스턴스',
    bullets: [
      '릴레이션(테이블)의 행은 [[투플(tuple)]], 열은 [[속성(attribute)]]이라 부른다.',
      '릴레이션의 전체 속성 개수는 [[차수(degree)]], 전체 투플 개수는 [[카디널리티(cardinality)]]이다.',
      '하나의 속성이 가질 수 있는 모든 원자 값들의 집합을 [[도메인(domain)]]이라 하며, 삽입 가능한 최대 투플 수는 각 속성 도메인 크기의 곱이다.',
      '릴레이션 스키마(내포)는 논리적 구조로서 [[정적]]인 특징이 있고, 릴레이션 인스턴스(외연)는 시점별 투플 집합으로서 [[동적]]인 특징이 있다.'
    ],
    relatedId: 9
  },
  {
    id: 'c05-2',
    ch: '05',
    badge: 'Ch.05 · 02',
    title: '릴레이션 4대 특성 & NULL의 의미',
    bullets: [
      '투플의 유일성: 하나의 릴레이션에는 [[중복 투플 불가]] (모든 투플은 서로 다른 값을 가진다).',
      '순서 무관성: 하나의 릴레이션에서 [[투플 순서와 속성 순서 모두 무의미]]하다.',
      '속성의 원자성: 모든 속성의 값은 더는 분해할 수 없는 [[원자 값]]만 허용된다 (예: 자격증 여러 개를 한 칸에 쉼표로 나열하면 위배).',
      '널(NULL) 값: 아직 모르거나 적합한 값이 없음을 뜻하며, [[숫자 0이나 공백 문자와 같은 의미가 아니다]].'
    ],
    relatedId: 15
  },
  {
    id: 'c05-3',
    ch: '05',
    badge: 'Ch.05 · 03',
    title: '키(Key) 체계 완전 정복',
    bullets: [
      '[[슈퍼키]]: 투플에 대해 유일성은 만족하지만 최소성은 만족시키지 못할 수 있는 속성 집합 (모든 후보키는 슈퍼키지만 역은 성립 X).',
      '[[후보키]]: [[유일성과 최소성]]을 모두 만족하는 속성 집합.',
      '[[기본키(PK)]]: 후보키 중 검색·정렬을 위해 대표로 선택된 키 / [[대체키]]: 기본키로 선택되지 못한 나머지 후보키.',
      '[[외래키(FK)]]: 다른(또는 자기 자신) 릴레이션의 기본키를 참조하는 키. 대응 기본키와 [[도메인은 같아야 하지만 이름은 달라도 됨]]. 기본키로 사용 가능하며, [[NULL 값 허용]] 가능.',
      '[[자연키]]는 업무상 의미를 가진 속성 키, [[대리키]]는 식별을 위해 시스템이 별도로 부여한 키이다.'
    ],
    relatedId: 20
  },
  {
    id: 'c05-4',
    ch: '05',
    badge: 'Ch.05 · 04',
    title: '무결성 제약조건 2대 핵심',
    bullets: [
      '[[개체 무결성 제약조건]]: 기본키를 구성하는 모든 속성은 [[널(NULL) 값을 가질 수 없고]] 중복될 수 없다.',
      '[[참조 무결성 제약조건]]: 외래키는 참조할 수 없는 값을 가질 수 없다 (참조되는 릴레이션의 기본키 값과 일치하거나 NULL이어야 함).',
      '단, 기본키가 아닌 일반 속성(예: 보유 자격증)에 NULL이 들어가는 것은 개체 무결성 위배가 아니다.'
    ],
    relatedId: 24
  },
  {
    id: 'c05-5',
    ch: '05',
    badge: 'Ch.05 · 05',
    title: '참조 무결성 제약조건 검사 연산 표',
    bullets: [
      '외래키 측(참조하는 릴레이션)은 새로운 값을 넣거나 바꿀 때([[Insert, Update]]) 존재 여부를 검사한다.',
      '기본키 측(참조되는 릴레이션)은 기존 값을 지우거나 바꿀 때([[Delete, Update]]) 참조 중인 자식이 있는지 검사한다.'
    ],
    table: {
      headers: ['구분', 'Insert', 'Delete', 'Update'],
      rows: [
        ['참조되는 기본키 측', '✕', '◯ (검사)', '◯ (검사)'],
        ['외래키 측 (참조하는 측)', '◯ (검사)', '✕', '◯ (검사)']
      ]
    },
    relatedId: 31
  },

  // --- Ch.07 (6 cards) ---
  {
    id: 'c07-1',
    ch: '07',
    badge: 'Ch.07 · 01',
    title: 'DDL vs DML 분류 & 테이블 구조 변경',
    bullets: [
      '데이터 정의어(DDL): 테이블 스키마를 생성·변경·제거하는 [[CREATE, ALTER, DROP]].',
      '데이터 조작어(DML): 투플을 조회·삽입·수정·삭제하는 [[SELECT, INSERT, UPDATE, DELETE]].',
      '누락된 속성 추가: [[ALTER TABLE 테이블명 ADD 속성명 데이터타입;]] (최대 N글자 가변 문자열은 VARCHAR(N)).',
      '오라클에서 참조 제약조건과 함께 테이블 삭제: DROP TABLE 테이블명 [[CASCADE CONSTRAINTS]];.'
    ],
    relatedId: 36
  },
  {
    id: 'c07-2',
    ch: '07',
    badge: 'Ch.07 · 02',
    title: 'CREATE TABLE 제약조건 & 외래키 옵션',
    bullets: [
      '기본값 지정은 [[DEFAULT]], 값의 범위나 조건 제약은 [[CHECK]], 외래키 지정은 [[FOREIGN KEY]] 키워드를 사용한다.',
      '외래키 ON DELETE / ON UPDATE 옵션으로 가능한 4가지: [[CASCADE, SET NULL, SET DEFAULT, NO ACTION]] (주의: [[CHECK는 옵션 불가]]).',
      '[[ON DELETE CASCADE]]가 설정된 경우 부모 투플이 삭제되면 이를 참조하던 자식 투플도 연쇄 삭제된다.'
    ],
    relatedId: 40
  },
  {
    id: 'c07-3',
    ch: '07',
    badge: 'Ch.07 · 03',
    title: 'SELECT 논리적 실행 순서 · 패턴 · NULL',
    bullets: [
      '논리적 처리 순서: [[FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY]] (가장 먼저 처리되는 절은 FROM 절).',
      '중복 제거는 [[DISTINCT]] 키워드를 사용하며, 다중 정렬 시 콤마(,)로 우선순위(ASC/DESC)를 나열한다.',
      "문자열 패턴 비교: `_`는 임의의 1글자, `%`는 0글자 이상 (예: [[LIKE '_T%']]는 두 번째 문자가 T인 문자열).",
      '널(NULL) 비교는 `= NULL`이나 `!= NULL`이 아니라 반드시 [[IS NULL / IS NOT NULL]]을 사용한다.'
    ],
    relatedId: 45
  },
  {
    id: 'c07-4',
    ch: '07',
    badge: 'Ch.07 · 04',
    title: '집계함수 & GROUP BY / HAVING 함정',
    bullets: [
      '집계함수(SUM, AVG, MAX, MIN, COUNT) 중 모든 데이터 타입에 공통으로 사용 가능한 함수는 [[COUNT]]이다.',
      '[[COUNT(*)]]는 NULL을 포함한 전체 행 수를 세고, [[COUNT(속성)]]은 NULL을 제외한 행 수만 센다.',
      '그룹화 조건은 WHERE가 아니라 [[GROUP BY]]와 함께 [[HAVING]] 절에 작성해야 한다.',
      '주의: GROUP BY를 쓸 때 SELECT 절에 [[GROUP BY에 없는 일반 속성]]을 함께 적으면 오류가 발생한다.'
    ],
    relatedId: 43
  },
  {
    id: 'c07-5',
    ch: '07',
    badge: 'Ch.07 · 05',
    title: '조인 · 부속 질의 · 관계 대수 변환',
    bullets: [
      '표준 내부 조인은 [[FROM A INNER JOIN B ON 조인조건]] 형식을 사용한다.',
      '[[LEFT OUTER JOIN]]은 오른쪽과 매칭되지 않는 왼쪽 테이블의 행도 NULL로 채워 결과에 모두 포함한다.',
      '특정 과목 미수강 학생 검색: `!=` + `IN`이 아니라 반드시 [[NOT IN]] 또는 [[NOT EXISTS]]를 사용해야 한다.',
      '모든 값보다 큰 조건은 [[> ALL]]을 사용한다.',
      "관계 대수 변환: [[π → SELECT, σ → WHERE, ∧ → AND]] (조건 연결 시 `'한빛', AND`처럼 쉼표 넣지 않도록 주의!)."
    ],
    relatedId: 55
  },
  {
    id: 'c07-6',
    ch: '07',
    badge: 'Ch.07 · 06',
    title: 'INSERT · UPDATE · DELETE 핵심 문법',
    bullets: [
      '부분 속성 삽입: [[INSERT INTO 테이블(속성1, 속성2, ...) VALUES (값1, 값2, ...);]].',
      '조건부 수정: [[UPDATE 테이블 SET 속성1 = 값1, 속성2 = 값2 WHERE 조건;]] (기존 값 증가는 `연체료 = 연체료 + 1000`).',
      'WHERE 절 없는 DELETE: 테이블 구조는 남고 [[저장된 모든 투플만 삭제]]된다 (DROP TABLE과 다름).',
      'WHERE 절 없는 UPDATE: 테이블 내 [[모든 투플]]의 해당 속성 값이 일괄 수정된다.'
    ],
    relatedId: 47
  },

  // --- Ch.09 (4 cards) ---
  {
    id: 'c09-1',
    ch: '09',
    badge: 'Ch.09 · 01',
    title: '데이터베이스 설계 5단계 & 설계 목표',
    bullets: [
      '설계 5단계 순서: [[요구 사항 분석 → 개념적 설계 → 논리적 설계 → 물리적 설계 → 구현]].',
      '설계 시 고려 사항: 데이터 무결성, 데이터 일관성, 데이터 보안성, 회복성, 효율성 및 [[데이터 독립성]] 유지.',
      '함정 주의: [[데이터 종속성]]은 설계 시 유지해야 할 목표가 아니다 (반대로 독립성을 유지해야 함).'
    ],
    relatedId: 69
  },
  {
    id: 'c09-2',
    ch: '09',
    badge: 'Ch.09 · 02',
    title: '설계 단계별 핵심 산출물 구분',
    bullets: [
      '[[개념적 설계]]: 사용자의 요구 사항을 특정 DBMS에 독립적인 개념적 스키마([[E-R 다이어그램]])로 표현한다.',
      '[[논리적 설계]]: 개념적 구조로부터 특정 목표 DBMS가 처리할 수 있는 [[논리적 스키마(릴레이션 스키마)]]를 생성한다.',
      '[[물리적 설계]]: 저장 장치에 실제로 저장하기 위한 [[저장 레코드 형식, 인덱스 구조, 접근 경로]] 등을 결정한다.',
      '[[구현]]: 목표 DBMS에서 SQL(DDL 등) 문을 실행하여 실제 데이터베이스를 생성한다.'
    ],
    relatedId: 73
  },
  {
    id: 'c09-3',
    ch: '09',
    badge: 'Ch.09 · 03',
    title: 'E-R 다이어그램 → 릴레이션 변환 규칙',
    bullets: [
      '모든 [[개체(Entity)]]는 각각 독립적인 릴레이션으로 변환한다.',
      '[[1:N 관계]]는 별도 릴레이션을 만들지 않고, [[N측 개체 릴레이션에 1측 기본키(외래키)와 관계의 속성을 통합]]한다.',
      '[[N:M 관계]]는 반드시 [[별도의 독립적인 릴레이션]]으로 표현하며, 양쪽 기본키를 외래키이자 복합 기본키로 사용한다.',
      '자기 자신을 참조하는 1:N 순환 관계(예: 멘토-멘티) 역시 N측 릴레이션에 외래키(`멘토학번`)와 관계 속성을 포함한다.'
    ],
    relatedId: 75
  },
  {
    id: 'c09-4',
    ch: '09',
    badge: 'Ch.09 · 04',
    title: '요구 사항 분석: 개체 · 관계 속성 · 참여 특성',
    bullets: [
      '독립적으로 관리되는 핵심 대상은 [[개체(Entity)]]이다 (예: 도서관의 회원, 도서).',
      '두 개체가 관계를 맺을 때 비로소 발생하는 정보는 [[관계의 속성]]이다 (예: 수강 관계의 수강학기, 성적).',
      '매핑 카디널리티가 `1:N`일 때 "반드시 소속되어야 한다"는 [[필수 참여]], "없을 수도 있다"는 [[선택 참여]]로 판별한다.'
    ],
    relatedId: 79
  }
];

window.TRAP_NOTES = [
  {
    id: 'trap-1',
    title: 'Ch07-06 · 모든 데이터 타입에 사용 가능한 집계함수',
    desc: '교재 사진 필기에는 MAX에 표시되어 있으나, 문자·날짜·숫자 등 모든 데이터 타입에 공통으로 사용할 수 있는 집계함수는 COUNT입니다.',
    targetQuestionId: 31
  },
  {
    id: 'trap-2',
    title: 'Ch07-17 & 20 · COUNT(*) vs COUNT(속성) 및 LEFT OUTER JOIN 투플 수',
    desc: 'Ch07-17은 COUNT(*)=4, COUNT(나이)=3 (NULL 제외)입니다. Ch07-20은 LEFT OUTER JOIN이므로 예약이 없는 객실 R103도 결과에 포함되어 총 4개 투플이 출력됩니다.',
    targetQuestionId: 36
  },
  {
    id: 'trap-3',
    title: "Ch07-30 · 관계 대수 → SQL 변환 시 쉼표(,) 오타 주의",
    desc: "WHERE 절에서 두 조건을 연결할 때 `출판사 = '한빛', AND 재고량 >= 50`처럼 '한빛' 뒤에 쉼표(,)를 넣으면 SQL 문법 오류가 발생합니다. 반드시 쉼표 없이 `AND`로 연결하세요.",
    targetQuestionId: 12
  },
  {
    id: 'trap-4',
    title: 'Ch09-12 & 13 · 관계의 속성 및 매핑 카디널리티·참여 특성',
    desc: 'Ch09-12에서 학생-과목 수강 관계의 속성은 `수강학기, 성적`입니다. Ch09-13에서는 `부서 : 직원 = 1 : N`, `직원 필수 참여`, `부서 선택 참여`가 정답입니다.',
    targetQuestionId: 45
  }
];

window.EXAM_QUESTIONS = [
  // ================= PART 1. 객관식 (01 ~ 20) =================
  {
    id: 1,
    part: 'PART 1',
    type: 'mc',
    ch: '05',
    source: 'Ch05-24',
    prompt: '다음 설명에 해당하는 관계 데이터 모델의 용어는?',
    stimulus: [
      { type: 'box', text: '관계 데이터 모델에서 하나의 속성이 가질 수 있는 모든 값들의 집합' }
    ],
    options: ['차수(degree)', '카디널리티(cardinality)', '도메인(domain)', '릴레이션 인스턴스(relation instance)'],
    answer: 2,
    explanation: '하나의 속성이 가질 수 있는 모든 원자 값들의 집합을 도메인(domain)이라고 합니다.'
  },
  {
    id: 2,
    part: 'PART 1',
    type: 'mc',
    ch: '05',
    source: 'Ch05-25',
    prompt: '관계 데이터 모델의 키(Key)에 대한 다음 설명 중 옳은 것을 모두 고른 것은?',
    stimulus: [
      {
        type: 'list',
        items: [
          '㉠ 슈퍼키는 후보키이기도 하다.',
          '㉡ 기본키는 후보키이기도 하다.',
          '㉢ 기본키로 외래키를 사용할 수 있다.',
          '㉣ 외래키는 널(NULL) 값이 허용되지 않는다.',
          '㉤ 외래키의 속성 개수와 참조되는 릴레이션에 있는 기본키의 속성 개수는 같아야 한다.'
        ]
      }
    ],
    options: ['㉠, ㉡, ㉢', '㉡, ㉢, ㉤', '㉡, ㉣, ㉤', '㉠, ㉢, ㉤'],
    answer: 1,
    explanation: '후보키는 슈퍼키이지만 슈퍼키라고 해서 모두 후보키(최소성 만족)인 것은 아니므로 ㉠은 틀렸습니다. 또한 외래키는 개체 무결성과 달리 NULL 값을 허용할 수 있으므로 ㉣도 틀렸습니다.'
  },
  {
    id: 3,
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
    id: 4,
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
    id: 5,
    part: 'PART 1',
    type: 'mc',
    ch: '05',
    source: 'Ch05-30',
    prompt: '다음 사원 릴레이션을 보고 설명한 내용 중 옳지 않은 것은?',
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
    options: [
      '이 릴레이션의 차수(degree)는 5이다.',
      '이 릴레이션의 카디널리티(cardinality)는 3이다.',
      '사원이름 속성은 동명이인이 존재할 수 있어 유일성을 보장하지 못하므로 기본키로 적합하지 않다.',
      '기본키로 가장 적합한 속성은 직급이다.'
    ],
    answer: 3,
    explanation: '직급은 중복될 수 있으므로 기본키로 부적합합니다. 각 투플을 유일하게 식별할 수 있는 `사원번호`가 기본키로 가장 적합합니다.'
  },
  {
    id: 6,
    part: 'PART 1',
    type: 'mc',
    ch: '05',
    source: 'Ch05-31, 32',
    prompt: '아래 환자 릴레이션의 담당의사 속성이 의사 릴레이션의 기본키 의사번호를 참조하는 외래키일 때, 참조 무결성 제약조건의 영향을 받아 검사해야 하는 연산을 모두 고른 것은?',
    stimulus: [
      {
        type: 'box',
        text: '환자(환자번호(PK), 환자이름, 나이, 담당의사(FK))\n의사(의사번호(PK), 의사이름, 소속)'
      },
      {
        type: 'list',
        items: [
          'Ⓐ 환자 릴레이션에서 새로운 환자 투플을 삽입(Insert)하는 연산',
          'Ⓑ 환자 릴레이션에서 담당의사 속성 값을 변경(Update)하는 연산',
          'Ⓒ 환자 릴레이션에서 기존 환자 투플을 삭제(Delete)하는 연산',
          'Ⓓ 의사 릴레이션에서 새로운 의사 투플을 삽입(Insert)하는 연산',
          'Ⓔ 의사 릴레이션에서 의사번호 속성 값을 변경(Update)하는 연산',
          'Ⓕ 의사 릴레이션에서 기존 의사 투플을 삭제(Delete)하는 연산'
        ]
      }
    ],
    options: ['Ⓐ, Ⓑ, Ⓒ, Ⓕ', 'Ⓐ, Ⓑ, Ⓔ, Ⓕ', 'Ⓐ, Ⓓ, Ⓔ, Ⓕ', 'Ⓑ, Ⓒ, Ⓓ, Ⓔ'],
    answer: 1,
    explanation: '참조하는 릴레이션(외래키 측: 환자)에서는 Insert와 Update 시, 참조되는 릴레이션(기본키 측: 의사)에서는 Delete와 Update 시 참조 무결성 검사 대상이 됩니다.'
  },
  {
    id: 7,
    part: 'PART 1',
    type: 'mc',
    ch: '05',
    source: 'Ch05-33',
    prompt: 'A, B, C 속성으로 구성된 한 릴레이션에서 A 속성의 도메인은 2개 값, B 속성의 도메인은 3개 값, C 속성의 도메인은 4개 값을 갖는다면, 이 릴레이션에 삽입될 수 있는 투플의 최대 개수는?',
    options: ['9개', '12개', '24개', '48개'],
    answer: 2,
    explanation: '릴레이션은 중복 투플을 허용하지 않으므로 가능한 조합은 카티션 프로덕트 크기인 2 × 3 × 4 = 24개입니다.'
  },
  {
    id: 8,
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
    id: 9,
    part: 'PART 1',
    type: 'mc',
    ch: '05',
    source: 'Ch05-37',
    prompt: '다음 공연 예매 데이터베이스 스키마에서 공연의 기본키는 공연번호, 좌석의 기본키는 (공연번호, 좌석번호)이며, 예매는 좌석 릴레이션만을 참조한다고 가정한다. (가), (나), (다)에 대한 답으로 바르게 짝지어진 것은?',
    stimulus: [
      {
        type: 'box',
        text: '공연(공연번호(PK), 공연명, 공연일시)\n좌석(공연번호(PK), 좌석번호(PK), 등급)\n예매(예매번호(PK), 공연번호, 좌석번호, 예매자명, 예매일자)'
      },
      {
        type: 'list',
        items: [
          '(가) 좌석 릴레이션에서 외래키로 선언할 수 있는 속성',
          '(나) 예매 릴레이션에서 외래키로 선언할 수 있는 속성(집합)',
          '(다) 예매에 존재하지 않는 (공연번호, 좌석번호) 조합을 삽입할 때 위반하는 무결성 제약조건'
        ]
      }
    ],
    options: [
      '(가) 좌석번호 / (나) 공연번호 / (다) 개체 무결성 제약조건',
      '(가) 공연번호 / (나) (공연번호, 좌석번호) / (다) 참조 무결성 제약조건',
      '(가) 공연번호 / (나) 좌석번호 / (다) 도메인 무결성 제약조건',
      '(가) (공연번호, 좌석번호) / (나) 예매번호 / (다) 참조 무결성 제약조건'
    ],
    answer: 1,
    explanation: '`좌석`은 `공연`의 기본키 `공연번호`를 참조하고, `예매`는 `좌석`의 복합 기본키 `(공연번호, 좌석번호)` 전체를 외래키로 참조해야 합니다. 존재하지 않는 외래키 값을 삽입하면 참조 무결성을 위반합니다.'
  },
  {
    id: 10,
    part: 'PART 1',
    type: 'mc',
    ch: '07',
    source: 'Ch07-28',
    prompt: '다음 SQL 문을 모두 실행하여 테이블 생성 및 데이터 삽입을 마친 뒤, 마지막 DELETE 문을 성공적으로 실행했을 때 부서 테이블과 사원 테이블의 카디널리티로 옳은 것은?',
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
    options: ['부서: 1, 사원: 3', '부서: 1, 사원: 2', '부서: 1, 사원: 1', '부서: 2, 사원: 1'],
    answer: 2,
    explanation: '`ON DELETE CASCADE` 옵션 때문에 `부서`에서 `P2`가 삭제되면 `P2`를 참조하던 `사원`의 `200`, `300` 투플도 함께 연쇄 삭제됩니다. 결과적으로 부서 1개(`P1`), 사원 1개(`100`)가 남습니다.'
  },
  {
    id: 11,
    part: 'PART 1',
    type: 'mc',
    ch: '07',
    source: 'Ch07-29',
    prompt: '다음 SQL 명령어를 DDL과 DML로 바르게 분류한 것은?',
    stimulus: [
      { type: 'box', text: 'Ⓐ CREATE   Ⓑ SELECT   Ⓒ DROP   Ⓓ ALTER\nⒺ DELETE   Ⓕ INSERT   Ⓖ UPDATE' }
    ],
    options: [
      'DDL: Ⓐ, Ⓒ, Ⓓ / DML: Ⓑ, Ⓔ, Ⓕ, Ⓖ',
      'DDL: Ⓐ, Ⓒ, Ⓓ, Ⓔ / DML: Ⓑ, Ⓕ, Ⓖ',
      'DDL: Ⓐ, Ⓓ / DML: Ⓑ, Ⓒ, Ⓔ, Ⓕ, Ⓖ',
      'DDL: Ⓐ, Ⓑ, Ⓒ, Ⓓ / DML: Ⓔ, Ⓕ, Ⓖ'
    ],
    answer: 0,
    explanation: '데이터 정의어(DDL)는 테이블 구조를 정의·수정·제거하는 `CREATE, ALTER, DROP`이고, 데이터 조작어(DML)는 투플을 조회·삽입·수정·삭제하는 `SELECT, INSERT, UPDATE, DELETE`입니다.'
  },
  {
    id: 12,
    part: 'PART 1',
    type: 'mc',
    ch: '07',
    source: 'Ch07-30',
    prompt: '다음 관계 대수식과 동일한 의미를 가지는 SQL 문은?',
    stimulus: [
      { type: 'algebra', text: 'π<sub>도서명, 가격</sub>(σ<sub>출판사=\'한빛\' ∧ 재고량≥50</sub>(도서))' }
    ],
    options: [
      "SELECT 도서명, 가격 FROM 도서 WHERE 출판사 = '한빛' OR 재고량 >= 50;",
      "SELECT 도서명, 가격 FROM 도서 WHERE 출판사 = '한빛' AND 재고량 >= 50;",
      "SELECT 도서명, 가격 FROM 도서 WHERE 출판사 = '한빛' AND 재고량 > 50;",
      "SELECT * FROM 도서 WHERE 출판사 = '한빛' AND 재고량 >= 50;"
    ],
    answer: 1,
    explanation: '프로젝트 연산자(π)는 `SELECT 도서명, 가격`, 셀렉트 연산자(σ) 안의 ∧(논리곱)는 `AND`, ≥ 50은 `>= 50`으로 변환합니다. (조건 사이에 쉼표 `,`를 쓰지 않도록 주의!)'
  },
  {
    id: 13,
    part: 'PART 1',
    type: 'mc',
    ch: '07',
    source: 'Ch07-31',
    prompt: '제품 테이블에 제조업체가 대한식품인 제품 50개, 민국푸드인 제품 30개, 한빛제과인 제품 50개가 저장되어 있다. 아래 세 SQL 문의 실행 결과 투플 수를 순서대로 바르게 나열한 것은?',
    stimulus: [
      {
        type: 'sql',
        code: `(1) SELECT 제조업체 FROM 제품;
(2) SELECT DISTINCT 제조업체 FROM 제품;
(3) SELECT 제품명 FROM 제품 WHERE 제조업체 = '대한식품';`
      }
    ],
    options: ['130, 3, 50', '3, 3, 50', '130, 130, 50', '130, 3, 1'],
    answer: 0,
    explanation: '(1) `DISTINCT`가 없으므로 전체 투플 수 50+30+50=130개, (2) 중복 제거 후 3개, (3) 대한식품 제품만 검색하므로 50개입니다.'
  },
  {
    id: 14,
    part: 'PART 1',
    type: 'mc',
    ch: '07',
    source: 'Ch07-32(3)',
    prompt: '다음 학생 테이블에서 아래 SQL 문을 실행했을 때 가장 먼저 출력되는 학생은?',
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
    options: ['박수정', '홍민호', '김우리', '이진아'],
    answer: 1,
    explanation: '`학과 DESC` 내림차순이면 `호텔관광경영학과`(ㅎ)가 가장 먼저 오고, 같은 학과 내에서 `학점 ASC` 오름차순이므로 가장 낮은 학점(2.8)인 `홍민호`가 첫 번째로 출력됩니다.'
  },
  {
    id: 15,
    part: 'PART 1',
    type: 'mc',
    ch: '07',
    source: 'Ch07-32(4)',
    prompt: "위 14번의 학생 테이블에서 '김우리' 학생과 같은 학과에 속한 학생들의 평균 학점을 검색하되, 결과 속성 이름을 '평균학점'으로 출력하는 SQL 문으로 옳은 것은?",
    codeOptions: true,
    options: [
      "SELECT AVG(학점) AS 평균학점\nFROM 학생\nWHERE 학과 = (SELECT 학과 FROM 학생 WHERE 이름 = '김우리');",
      "SELECT AVG(학점) AS 평균학점\nFROM 학생\nWHERE 이름 = (SELECT 학과 FROM 학생 WHERE 이름 = '김우리');",
      "SELECT 학과, AVG(학점) AS 평균학점\nFROM 학생\nGROUP BY 학과\nHAVING 이름 = '김우리';",
      "SELECT AVG(학점) AS 평균학점\nFROM 학생\nWHERE 학과 = '김우리';"
    ],
    answer: 0,
    explanation: '부속 질의문 `(SELECT 학과 FROM 학생 WHERE 이름 = \'김우리\')`로 김우리의 학과(`건축학과`)를 구한 뒤, 해당 학과 학생들의 `AVG(학점)`을 `AS 평균학점`으로 출력합니다.'
  },
  {
    id: 16,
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
    id: 17,
    part: 'PART 1',
    type: 'mc',
    ch: '07',
    source: 'Ch07-34(2)',
    prompt: '수강(학번, 과목번호, 중간성적, 기말성적, 학점) 테이블에서 3명 이상의 학생이 수강하는 과목에 대해 과목별 등록 학생의 수(학생수)와 기말성적의 평균(성적평균)을 검색하는 SQL 문으로 옳은 것은?',
    codeOptions: true,
    options: [
      "SELECT 과목번호, COUNT(*) AS 학생수, AVG(기말성적) AS 성적평균\nFROM 수강\nWHERE COUNT(*) >= 3\nGROUP BY 과목번호;",
      "SELECT 과목번호, COUNT(*) AS 학생수, AVG(기말성적) AS 성적평균\nFROM 수강\nGROUP BY 과목번호\nHAVING COUNT(*) >= 3;",
      "SELECT 과목번호, COUNT(*) AS 학생수, AVG(기말성적) AS 성적평균\nFROM 수강\nGROUP BY 과목번호\nHAVING COUNT(*) > 3;",
      "SELECT 과목번호, COUNT(*) AS 학생수, AVG(기말성적) AS 성적평균\nFROM 수강\nHAVING COUNT(*) >= 3;"
    ],
    answer: 1,
    explanation: '그룹별 집계 조건(`COUNT(*) >= 3`)은 `WHERE` 절이 아니라 `GROUP BY 과목번호`와 함께 `HAVING` 절에 작성해야 합니다.'
  },
  {
    id: 18,
    part: 'PART 1',
    type: 'mc',
    ch: '07',
    source: 'Ch07-34(4)',
    prompt: "학생(학번, 이름, 학년)과 수강(학번, 과목번호, 중간성적, 기말성적, 학점) 테이블에서 과목번호가 'A003'인 과목을 수강하지 않는 학생의 이름과 학년을 IN 연산자를 이용해 검색하는 SQL 문으로 옳은 것은?",
    codeOptions: true,
    options: [
      "SELECT 이름, 학년 FROM 학생\nWHERE 학번 NOT IN (SELECT 학번 FROM 수강 WHERE 과목번호 = 'A003');",
      "SELECT 이름, 학년 FROM 학생\nWHERE 학번 IN (SELECT 학번 FROM 수강 WHERE 과목번호 != 'A003');",
      "SELECT 이름, 학년 FROM 학생\nWHERE 학번 NOT IN (SELECT 과목번호 FROM 수강 WHERE 과목번호 = 'A003');",
      "SELECT 이름, 학년 FROM 학생\nWHERE 과목번호 NOT IN (SELECT 과목번호 FROM 수강 WHERE 과목번호 = 'A003');"
    ],
    answer: 0,
    explanation: "`과목번호 != 'A003'`으로 `IN`을 사용하면 A003을 수강하면서 다른 과목도 함께 듣는 학생까지 포함되어 버립니다. 반드시 `A003`을 수강하는 학번 집합에서 제외(`NOT IN`)해야 합니다."
  },
  {
    id: 19,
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
      "SELECT 회원.회원이름, 도서.도서명, 대출.대출일자\nFROM 회원, 도서, 대출\nWHERE 회원.회원번호 = 대출.회원번호\n  AND 도서.도서번호 = 대출.도서번호\n  AND 대출.반납일자 = NULL\nORDER BY 대출.대출일자 ASC;",
      "SELECT 회원.회원이름, 도서.도서명, 대출.대출일자\nFROM 회원, 도서, 대출\nWHERE 회원.회원번호 = 대출.회원번호\n  AND 도서.도서번호 = 대출.도서번호\n  AND 대출.반납일자 IS NULL\nORDER BY 대출.대출일자 DESC;",
      "SELECT 회원.회원이름, 도서.도서명, 대출.대출일자\nFROM 회원, 도서, 대출\nWHERE 회원.회원번호 = 대출.회원번호\n  AND 도서.도서번호 = 대출.도서번호\n  AND 대출.반납일자 IS NULL\nORDER BY 대출.대출일자 ASC;",
      "SELECT 회원.회원이름, 도서.도서명, 대출.대출일자\nFROM 회원, 도서, 대출\nWHERE 대출.반납일자 IS NULL\nORDER BY 대출.대출일자 ASC;"
    ],
    answer: 2,
    explanation: 'NULL 비교는 `= NULL`이 아니라 `IS NULL`을 써야 하며, 대출일자가 빠른 순은 오름차순(`ASC`), 그리고 3개 테이블의 조인 조건을 반드시 명시해야 합니다.'
  },
  {
    id: 20,
    part: 'PART 1',
    type: 'mc',
    ch: '09',
    source: 'Ch09-01',
    prompt: '다음은 데이터베이스를 설계하기 위한 5단계이다. 순서대로 바르게 나열한 것은?',
    stimulus: [
      { type: 'box', text: 'Ⓐ 구현   Ⓑ 논리적 설계   Ⓒ 개념적 설계   Ⓓ 요구 사항 분석   Ⓔ 물리적 설계' }
    ],
    options: [
      'Ⓓ → Ⓑ → Ⓒ → Ⓔ → Ⓐ',
      'Ⓓ → Ⓒ → Ⓑ → Ⓔ → Ⓐ',
      'Ⓒ → Ⓓ → Ⓑ → Ⓔ → Ⓐ',
      'Ⓓ → Ⓒ → Ⓔ → Ⓑ → Ⓐ'
    ],
    answer: 1,
    explanation: '데이터베이스 설계 5단계 순서: 요구 사항 분석(Ⓓ) → 개념적 설계(Ⓒ) → 논리적 설계(Ⓑ) → 물리적 설계(Ⓔ) → 구현(Ⓐ).'
  },

  // ================= PART 2. 단답형 · 빈칸 채우기 (21 ~ 45) =================
  {
    id: 21,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-01',
    prompt: '개체에 관한 데이터를 릴레이션이라 불리는 테이블 형태로 저장하고, 릴레이션들 사이의 관계는 기본키와 이를 참조하는 외래키로 표현하는 논리적 데이터 모델을 무엇이라 하는가?',
    fields: [
      {
        key: 'ans',
        label: '정답 입력',
        placeholder: '예: 관계 데이터 모델',
        modelAnswer: '관계 데이터 모델',
        matchMode: 'exact',
        accepted: ['관계 데이터 모델', '관계데이터모델', '관계 모델', '관계형 데이터 모델', 'relational data model']
      }
    ],
    explanation: '릴레이션(테이블)과 기본키·외래키를 중심으로 데이터를 표현하는 모델은 관계 데이터 모델입니다.'
  },
  {
    id: 22,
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
        placeholder: '예: 투플',
        modelAnswer: '투플(tuple)',
        matchMode: 'exact',
        accepted: ['투플', '튜플', 'tuple', '투플(tuple)', '튜플(tuple)']
      },
      {
        key: 'b',
        label: 'Ⓑ 빈칸 (열)',
        placeholder: '예: 속성',
        modelAnswer: '속성(attribute)',
        matchMode: 'exact',
        accepted: ['속성', 'attribute', '속성(attribute)']
      },
      {
        key: 'c',
        label: 'Ⓒ 빈칸 (릴레이션)',
        placeholder: '예: 테이블',
        modelAnswer: '테이블(table)',
        matchMode: 'exact',
        accepted: ['테이블', 'table', '테이블(table)']
      }
    ],
    explanation: '관계 데이터 모델에서 행은 투플(tuple), 열은 속성(attribute), 전체 테이블(table)은 릴레이션(relation)이라 부릅니다.'
  },
  {
    id: 23,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-06, 10',
    prompt: '다음 두 물음에 답하시오.',
    fields: [
      {
        key: 'q1',
        label: '(1) 관계 데이터 모델에서 릴레이션을 구성하는 모든 속성의 개수를 무엇이라 하는가?',
        placeholder: '예: 차수',
        modelAnswer: '차수(degree)',
        matchMode: 'exact',
        accepted: ['차수', 'degree', '차수(degree)', '디그리']
      },
      {
        key: 'q2',
        label: '(2) 스키마가 속성 5개, 후보키 3개를 가지고 인스턴스가 10개의 투플을 갖는다면 카디널리티는 얼마인가?',
        placeholder: '숫자 입력',
        modelAnswer: '10',
        matchMode: 'exact',
        accepted: ['10', '10개']
      }
    ],
    explanation: '릴레이션의 속성(열) 개수는 차수(degree), 투플(행) 개수는 카디널리티(cardinality)입니다. 따라서 10개의 투플을 가지면 카디널리티는 10입니다.'
  },
  {
    id: 24,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-12, 20',
    prompt: '다음 두 물음에 답하시오.',
    fields: [
      {
        key: 'q1',
        label: '(1) 하나의 릴레이션 내 속성 또는 속성들의 집합으로 구성되고, 모든 투플에 대해 유일성은 만족시키지만 최소성은 만족시키지 못하는 키는?',
        placeholder: '예: 슈퍼키',
        modelAnswer: '슈퍼키',
        matchMode: 'exact',
        accepted: ['슈퍼키', '슈퍼 키', 'super key', 'superkey']
      },
      {
        key: 'q2',
        label: '(2) 후보키가 반드시 만족해야 하는 두 가지 성질을 쓰시오.',
        placeholder: '예: 유일성, 최소성',
        modelAnswer: '유일성, 최소성',
        matchMode: 'keywords',
        keywordGroups: [['유일'], ['최소']]
      }
    ],
    explanation: '유일성만 만족하고 최소성은 만족하지 못하는 키는 슈퍼키이며, 후보키는 유일성과 최소성을 모두 만족해야 합니다.'
  },
  {
    id: 25,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-13',
    prompt: '다음 문장의 빈칸 Ⓐ, Ⓑ에 알맞은 키 용어를 쓰시오.',
    stimulus: [
      { type: 'box', text: '투플을 유일하게 구별하는 속성 또는 속성들의 집합으로 투플을 검색하거나 정렬할 때 주로 사용하는 키는 ( Ⓐ ), 릴레이션들 사이의 관계를 표현하는 키는 ( Ⓑ )다.' }
    ],
    fields: [
      {
        key: 'a',
        label: 'Ⓐ 빈칸',
        placeholder: '예: 기본키',
        modelAnswer: '기본키',
        matchMode: 'exact',
        accepted: ['기본키', '기본 키', 'primary key', 'pk']
      },
      {
        key: 'b',
        label: 'Ⓑ 빈칸',
        placeholder: '예: 외래키',
        modelAnswer: '외래키',
        matchMode: 'exact',
        accepted: ['외래키', '외래 키', 'foreign key', 'fk']
      }
    ],
    explanation: '검색/정렬에 주로 사용하는 대표 식별 키는 기본키(PK), 릴레이션 간 관계를 표현하는 키는 외래키(FK)입니다.'
  },
  {
    id: 26,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-15, 17',
    prompt: '다음 설명에 해당하는 무결성 제약조건의 이름을 각각 쓰시오.',
    fields: [
      {
        key: 'q1',
        label: '(1) 기본키를 구성하는 모든 속성은 널(NULL) 값을 가질 수 없다.',
        placeholder: '예: 개체 무결성 제약조건',
        modelAnswer: '개체 무결성 제약조건',
        matchMode: 'exact',
        accepted: ['개체 무결성 제약조건', '개체무결성제약조건', '개체 무결성', '개체무결성', 'entity integrity']
      },
      {
        key: 'q2',
        label: '(2) 릴레이션 A의 기본키 값을 변경하려면 이를 참조하는 릴레이션 B의 외래키 값도 함께 고려(변경)해야 한다.',
        placeholder: '예: 참조 무결성 제약조건',
        modelAnswer: '참조 무결성 제약조건',
        matchMode: 'exact',
        accepted: ['참조 무결성 제약조건', '참조무결성제약조건', '참조 무결성', '참조무결성', 'referential integrity']
      }
    ],
    explanation: '기본키의 NOT NULL 규칙은 개체 무결성 제약조건, 외래키와 참조되는 기본키 사이의 일관성 규칙은 참조 무결성 제약조건입니다.'
  },
  {
    id: 27,
    part: 'PART 2',
    type: 'short',
    ch: '05',
    source: 'Ch05-21',
    prompt: '고객 릴레이션의 속성이 고객아이디(PK), 회원번호, 이메일, 이름, 전화번호이고, 회원번호와 이메일은 모든 고객마다 다르다고 가정한다. 아래 보기 중 슈퍼키이지만 후보키는 아닌 것을 모두 쓰시오.',
    stimulus: [
      { type: 'box', text: '{회원번호},  {고객아이디},  {이메일, 이름},  {이름, 전화번호},  {고객아이디, 이름, 전화번호}' }
    ],
    fields: [
      {
        key: 'ans',
        label: '해당하는 속성 집합 모두 입력',
        placeholder: '예: {이메일, 이름}, {고객아이디, 이름, 전화번호}',
        modelAnswer: '{이메일, 이름}, {고객아이디, 이름, 전화번호}',
        matchMode: 'keywords',
        keywordGroups: [['이메일'], ['고객아이디'], ['전화번호']]
      }
    ],
    explanation: '{회원번호}와 {고객아이디}는 유일성과 최소성을 만족해 후보키이고, {이름, 전화번호}는 동명이인/동일번호 가능성 때문에 슈퍼키조차 아닙니다. 따라서 유일성은 만족하지만 불필요한 속성이 포함된 `{이메일, 이름}`과 `{고객아이디, 이름, 전화번호}`가 정답입니다.'
  },
  {
    id: 28,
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
        placeholder: '예: 자연키',
        modelAnswer: '자연키',
        matchMode: 'exact',
        accepted: ['자연키', '자연 키', 'natural key']
      },
      {
        key: 'b',
        label: 'Ⓑ 빈칸',
        placeholder: '예: 대리키',
        modelAnswer: '대리키',
        matchMode: 'exact',
        accepted: ['대리키', '대리 키', '인조키', 'surrogate key']
      }
    ],
    explanation: '업무적 의미가 있는 속성으로 구성된 키는 자연키, 시스템이 식별을 위해 별도로 생성한 키는 대리키입니다.'
  },
  {
    id: 29,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-02, 03',
    prompt: '다음 두 물음에 답하시오.',
    stimulus: [
      { type: 'sql', code: '-- (2) 오라클 기준 빈칸 채우기\nDROP TABLE 학생 (                    );' }
    ],
    fields: [
      {
        key: 'q1',
        label: '(1) 고객 테이블을 생성한 후 주소 속성이 누락되어 테이블 구조를 변경해 속성을 추가할 때 사용하는 SQL 명령어는?',
        placeholder: '예: ALTER',
        modelAnswer: 'ALTER (또는 ALTER TABLE)',
        matchMode: 'exact',
        accepted: ['alter', 'alter table']
      },
      {
        key: 'q2',
        label: '(2) 오라클에서 학생 테이블을 참조하는 제약조건과 함께 학생 테이블을 제거할 때 빈칸에 들어갈 키워드는?',
        placeholder: '예: CASCADE CONSTRAINTS',
        modelAnswer: 'CASCADE CONSTRAINTS',
        matchMode: 'exact',
        accepted: ['cascade constraints']
      }
    ],
    explanation: '테이블 구조 변경은 `ALTER` (`ALTER TABLE`), 오라클에서 참조 제약조건과 함께 테이블을 삭제할 때는 `CASCADE CONSTRAINTS`를 사용합니다.'
  },
  {
    id: 30,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-04, 05',
    prompt: 'SQL 문으로 테이블을 생성할 때 다음 목적에 사용하는 키워드를 각각 쓰시오.',
    fields: [
      {
        key: 'q1',
        label: '(1) 특정 속성에 대해 가능한 데이터 값의 범위를 지정하거나 제약 조건을 지정하여 데이터 무결성을 유지하기 위한 키워드',
        placeholder: '예: CHECK',
        modelAnswer: 'CHECK',
        matchMode: 'exact',
        accepted: ['check']
      },
      {
        key: 'q2',
        label: '(2) 외래키를 지정하기 위해 사용하는 키워드',
        placeholder: '예: FOREIGN KEY',
        modelAnswer: 'FOREIGN KEY',
        matchMode: 'exact',
        accepted: ['foreign key', 'foreignkey']
      }
    ],
    explanation: '값의 범위/제약조건 지정은 `CHECK`, 외래키 지정은 `FOREIGN KEY` 키워드를 사용합니다.'
  },
  {
    id: 31,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-06, 08',
    prompt: '다음 두 물음에 답하시오.',
    fields: [
      {
        key: 'q1',
        label: '(1) 집계함수(AVG, SUM, COUNT, MAX) 중 어떠한 데이터 타입에도 사용이 가능한 함수는?',
        placeholder: '예: COUNT',
        modelAnswer: 'COUNT',
        matchMode: 'exact',
        accepted: ['count', 'count()']
      },
      {
        key: 'q2',
        label: '(2) SQL 문에서 HAVING 키워드와 함께 사용하는 절은?',
        placeholder: '예: GROUP BY 절',
        modelAnswer: 'GROUP BY 절',
        matchMode: 'exact',
        accepted: ['group by', 'group by 절', 'groupby', 'groupby절']
      }
    ],
    explanation: '⚠️ 주의! 교재 필기에 MAX가 체크되어 있었지만 정답은 `COUNT`입니다(`SUM`, `AVG`는 숫자만, `COUNT`는 모든 타입 가능). `HAVING`은 반드시 `GROUP BY` 절과 함께 사용합니다.'
  },
  {
    id: 32,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-07, 09',
    prompt: '다음 두 물음에 답하시오.',
    stimulus: [
      {
        type: 'sql',
        code: `-- (1)\nSELECT 고객명 FROM 고객 WHERE 고객아이디 LIKE '_T%';\n\n-- (2)\nSELECT 고객이름 FROM 고객 WHERE (                 );`
      }
    ],
    fields: [
      {
        key: 'q1',
        label: '(1) 위 (1)번 SQL 문을 실행하면 어떤 고객들의 이름이 출력되는가?',
        placeholder: '예: 고객아이디의 두 번째 문자가 T인 고객들의 이름',
        modelAnswer: '고객아이디의 두 번째 문자가 T인 고객들의 이름',
        matchMode: 'keywords',
        keywordGroups: [['두번째', '두 번째', '2번째'], ['t']]
      },
      {
        key: 'q2',
        label: '(2) 고객 테이블에서 주소가 널 값이 아닌 모든 고객의 이름을 검색할 때 (2)번의 빈칸에 들어갈 조건은?',
        placeholder: '예: 주소 IS NOT NULL',
        modelAnswer: '주소 IS NOT NULL',
        matchMode: 'exact',
        accepted: ['주소 is not null', '주소isnotnull']
      }
    ],
    explanation: "`_`는 임의의 한 글자, `%`는 0글자 이상을 의미하므로 `'_T%'`는 두 번째 문자가 T인 문자열입니다. NULL이 아닌 조건은 `!= NULL`이 아니라 `주소 IS NOT NULL`로 검사합니다."
  },
  {
    id: 33,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-11, 12',
    prompt: '다음 두 물음에 답하시오.',
    stimulus: [
      { type: 'sql', code: "-- (2) 빈칸 채우기\nUPDATE 학생 ( Ⓐ ) 점수 = 점수 + 5 ( Ⓑ ) 성명 = '홍길동';" }
    ],
    fields: [
      {
        key: 'q1',
        label: "(1) 제품(제품코드, 제품명, 가격, 제조일자) 테이블에 제품코드 100, 제품명 '깨끗세제', 가격 5000인 투플을 삽입하는 SQL 문을 작성하시오.",
        placeholder: "INSERT INTO 제품(제품코드, 제품명, 가격) VALUES (100, '깨끗세제', 5000);",
        modelAnswer: "INSERT INTO 제품(제품코드, 제품명, 가격) VALUES (100, '깨끗세제', 5000);",
        matchMode: 'keywords',
        keywordGroups: [['insert into 제품'], ['제품코드'], ['제품명'], ['가격'], ['values'], ['100'], ['깨끗세제'], ['5000']]
      },
      {
        key: 'q2a',
        label: '(2) Ⓐ 빈칸 키워드',
        placeholder: '예: SET',
        modelAnswer: 'SET',
        matchMode: 'exact',
        accepted: ['set']
      },
      {
        key: 'q2b',
        label: '(2) Ⓑ 빈칸 키워드',
        placeholder: '예: WHERE',
        modelAnswer: 'WHERE',
        matchMode: 'exact',
        accepted: ['where']
      }
    ],
    explanation: '일부 속성(`제조일자` 제외)만 지정해 삽입할 때는 `INSERT INTO 테이블(속성리스트) VALUES (값리스트);` 형식을 사용합니다. `UPDATE` 문은 `UPDATE 테이블 SET 변경내용 WHERE 조건;` 순서입니다.'
  },
  {
    id: 34,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-13',
    prompt: '아래 두 SQL 문이 동일한 결과 테이블을 반환하도록 빈칸 Ⓐ, Ⓑ에 들어갈 키워드를 쓰시오.',
    stimulus: [
      {
        type: 'sql',
        code: `-- (1)
SELECT 학생.이름, 학과.이름
FROM 학생, 학과
WHERE 학생.중간성적 >= 50 AND 학생.소속학과 = 학과.학과번호;

-- (2)
SELECT 학생.이름, 학과.이름
FROM 학생 ( Ⓐ ) 학과 ( Ⓑ ) 학생.소속학과 = 학과.학과번호
WHERE 학생.중간성적 >= 50;`
      }
    ],
    fields: [
      {
        key: 'a',
        label: 'Ⓐ 빈칸',
        placeholder: '예: INNER JOIN',
        modelAnswer: 'INNER JOIN',
        matchMode: 'exact',
        accepted: ['inner join', 'join']
      },
      {
        key: 'b',
        label: 'Ⓑ 빈칸',
        placeholder: '예: ON',
        modelAnswer: 'ON',
        matchMode: 'exact',
        accepted: ['on']
      }
    ],
    explanation: 'WHERE 절의 동등 조인을 표준 조인 문법으로 바꿀 때는 `FROM 테이블1 INNER JOIN 테이블2 ON 조인조건`을 사용합니다.'
  },
  {
    id: 35,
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
      {
        type: 'sql',
        code: "SELECT 성명 FROM 사원\nWHERE 소속부서 = (SELECT 소속부서 FROM 사원 WHERE 성명 = '오형우');"
      }
    ],
    fields: [
      {
        key: 'ans',
        label: '출력되는 성명 모두 입력',
        placeholder: '예: 김미라, 오형우',
        modelAnswer: '김미라, 오형우',
        matchMode: 'keywords',
        keywordGroups: [['김미라'], ['오형우']]
      }
    ],
    explanation: "오형우의 소속부서는 `'총무과'`이므로 총무과에 속한 사원인 `김미라`, `오형우`가 모두 출력됩니다."
  },
  {
    id: 36,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-17',
    prompt: '다음 회원 테이블에서 아래 SQL 문을 실행했을 때 출력되는 전체회원수와 나이입력회원수 값을 각각 쓰시오.',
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
      },
      { type: 'sql', code: 'SELECT COUNT(*) AS 전체회원수, COUNT(나이) AS 나이입력회원수\nFROM 회원;' }
    ],
    fields: [
      {
        key: 'total',
        label: '전체회원수',
        placeholder: '숫자 입력',
        modelAnswer: '4',
        matchMode: 'exact',
        accepted: ['4', '4명', '4개']
      },
      {
        key: 'ageCount',
        label: '나이입력회원수',
        placeholder: '숫자 입력',
        modelAnswer: '3',
        matchMode: 'exact',
        accepted: ['3', '3명', '3개']
      }
    ],
    explanation: '`COUNT(*)`는 NULL을 포함한 전체 행 수(4)를 세고, `COUNT(나이)`는 NULL을 제외한 행 수(3)만 셉니다.'
  },
  {
    id: 37,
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
      {
        type: 'sql',
        code: 'SELECT 객실.객실번호, 객실.객실유형, 예약.예약번호\nFROM 객실 LEFT OUTER JOIN 예약 ON 객실.객실번호 = 예약.객실번호;'
      }
    ],
    fields: [
      {
        key: 'ans',
        label: '결과 투플 수',
        placeholder: '예: 4개',
        modelAnswer: '4개',
        matchMode: 'exact',
        accepted: ['4', '4개']
      }
    ],
    explanation: '`LEFT OUTER JOIN`이므로 왼쪽 테이블 `객실`의 모든 행이 유지됩니다. `R101-B001`, `R101-B002`, `R102-B003`, 그리고 예약이 없는 `R103-NULL`까지 총 4개의 투플이 반환됩니다.'
  },
  {
    id: 38,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-21, 25',
    prompt: '다음 두 SQL 문의 빈칸에 알맞은 연산자를 각각 쓰시오.',
    stimulus: [
      {
        type: 'sql',
        code: `-- (1) 어떤 동아리에도 가입하지 않은 학생의 이름 검색
SELECT 이름 FROM 학생
WHERE (            ) (SELECT * FROM 가입 WHERE 학생.학번 = 가입.학번);

-- (2) 오프라인 강좌의 모든 수강료보다 비싼 온라인 강좌 검색
SELECT 강좌명, 수강료 FROM 강좌
WHERE 운영방식 = '온라인' AND 수강료 > (     ) (SELECT 수강료 FROM 강좌 WHERE 운영방식 = '오프라인');`
      }
    ],
    fields: [
      {
        key: 'q1',
        label: '(1) 빈칸 연산자',
        placeholder: '예: NOT EXISTS',
        modelAnswer: 'NOT EXISTS',
        matchMode: 'exact',
        accepted: ['not exists', 'notexists']
      },
      {
        key: 'q2',
        label: '(2) 빈칸 연산자',
        placeholder: '예: ALL',
        modelAnswer: 'ALL',
        matchMode: 'exact',
        accepted: ['all']
      }
    ],
    explanation: '가입 내역 행이 존재하지 않는 학생은 `NOT EXISTS`, 부속 질의 결과 집합의 모든 값보다 큰 조건은 `> ALL` 연산자를 사용합니다.'
  },
  {
    id: 39,
    part: 'PART 2',
    type: 'short',
    ch: '07',
    source: 'Ch07-22, 26',
    prompt: '다음 두 물음에 답하시오.',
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
      {
        type: 'sql',
        code: '-- (1)\nSELECT 직원이름 FROM 직원 ORDER BY 부서명 DESC, 근무연수 ASC;'
      }
    ],
    fields: [
      {
        key: 'q1',
        label: '(1) 위 SQL 문을 실행했을 때 가장 먼저 출력되는 직원은 누구인가?',
        placeholder: '예: 김도윤',
        modelAnswer: '김도윤',
        matchMode: 'exact',
        accepted: ['김도윤']
      },
      {
        key: 'q2',
        label: '(2) SELECT ~ FROM ~ WHERE ~ GROUP BY ~ HAVING ~ ORDER BY ~ 구문에서 논리적으로 가장 먼저 처리되는 절은?',
        placeholder: '예: FROM 절',
        modelAnswer: 'FROM 절',
        matchMode: 'exact',
        accepted: ['from', 'from 절', 'from절']
      }
    ],
    explanation: '(1) `부서명 DESC` 내림차순이면 `인사팀`(ㅇ) > `기획팀`(ㄱ) > `개발팀`(ㄱ) 순이므로 `김도윤`이 가장 먼저 출력됩니다. (2) SQL 논리적 처리 순서는 `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`입니다.'
  },
  {
    id: 40,
    part: 'PART 2',
    type: 'short',
    ch: '09',
    source: 'Ch09-03',
    prompt: '데이터베이스를 저장 장치에 실제로 저장하기 위한 저장 레코드 형식과 인덱스 구조를 설계하고, 접근 경로 등을 결정하는 데이터베이스 설계 단계는 무엇인가?',
    fields: [
      {
        key: 'ans',
        label: '설계 단계 입력',
        placeholder: '예: 물리적 설계',
        modelAnswer: '물리적 설계',
        matchMode: 'exact',
        accepted: ['물리적 설계', '물리적설계', '물리 설계', '물리적 설계 단계']
      }
    ],
    explanation: '저장 레코드 형식, 인덱스 구조, 접근 경로 등을 결정하는 단계는 물리적 설계입니다.'
  },
  {
    id: 41,
    part: 'PART 2',
    type: 'short',
    ch: '09',
    source: 'Ch09-04, 05',
    prompt: '다음 문장의 빈칸 Ⓐ, Ⓑ에 알맞은 설계 단계를 쓰시오.',
    stimulus: [
      {
        type: 'box',
        text: '사용자의 요구 사항을 DBMS에 독립적인 개념적 스키마(E-R 다이어그램)로 표현하는 단계는 ( Ⓐ )이고, 이를 바탕으로 특정 목표 DBMS에 적합한 스키마를 생성하는 단계는 ( Ⓑ )이다.'
      }
    ],
    fields: [
      {
        key: 'a',
        label: 'Ⓐ 빈칸',
        placeholder: '예: 개념적 설계',
        modelAnswer: '개념적 설계',
        matchMode: 'exact',
        accepted: ['개념적 설계', '개념적설계', '개념 설계', '개념적 설계 단계']
      },
      {
        key: 'b',
        label: 'Ⓑ 빈칸',
        placeholder: '예: 논리적 설계',
        modelAnswer: '논리적 설계',
        matchMode: 'exact',
        accepted: ['논리적 설계', '논리적설계', '논리 설계', '논리적 설계 단계']
      }
    ],
    explanation: '개념적 설계는 DBMS에 독립적인 개념적 스키마(E-R 다이어그램)를 만들고, 논리적 설계는 특정 목표 DBMS에 적합한 논리적 스키마(릴레이션 스키마 등)를 생성합니다.'
  },
  {
    id: 42,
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
        placeholder: '예: A, B, C, R2',
        modelAnswer: 'A, B, C, R2',
        matchMode: 'keywords',
        keywordGroups: [['a'], ['b'], ['c'], ['r2']]
      }
    ],
    explanation: '개체 A, B, C는 각각 독립적인 릴레이션으로 변환되고, 다대다(n:m) 관계인 R2만 별도의 릴레이션으로 표현됩니다. 일대다(1:n) 관계인 R1은 N측인 B 릴레이션에 외래키로 통합됩니다.'
  },
  {
    id: 43,
    part: 'PART 2',
    type: 'short',
    ch: '09',
    source: 'Ch09-09',
    prompt: '다음 요구 사항을 릴레이션 스키마로 설계할 때, 학생 릴레이션에 포함되어야 할 속성들을 모두 나열하시오.',
    stimulus: [
      {
        type: 'list',
        items: [
          '기본 속성: 학생(학번, 이름), 교수(교수ID, 이름)',
          '대학에서 1, 2학년 학생은 교수로부터 지도를 받는다 (교수 : 학생 = 1 : N, 관계 속성: 지도내용).',
          '멘티인 1학년 학생이 멘토인 2학년 학생으로부터 조언을 받는다 (멘토 : 멘티 = 1 : N, 관계 속성: 멘토링내용).'
        ]
      }
    ],
    fields: [
      {
        key: 'ans',
        label: '학생 릴레이션의 모든 속성 입력',
        placeholder: '예: 학번, 이름, 지도교수ID, 지도내용, 멘토학번, 멘토링내용',
        modelAnswer: '학번, 이름, 지도교수ID, 지도내용, 멘토학번, 멘토링내용',
        matchMode: 'keywords',
        keywordGroups: [['학번'], ['이름'], ['지도교수'], ['지도내용'], ['멘토'], ['멘토링내용']]
      }
    ],
    explanation: '교수:학생 = 1:N, 멘토:멘티 = 1:N이므로 두 관계 모두 N측인 학생 릴레이션에 외래키(`지도교수ID`, `멘토학번`)와 각 관계의 속성(`지도내용`, `멘토링내용`)이 포함됩니다.'
  },
  {
    id: 44,
    part: 'PART 2',
    type: 'short',
    ch: '09',
    source: 'Ch09-10',
    prompt: "직원(사번, 이름, 부서번호)의 부서번호가 부서(번호, 부서명)의 번호를 참조하는 외래키이며 아래와 같은 데이터가 주어졌을 때, 부서와 직원 간의 '관리' 관계는 어느 쪽에서 어느 쪽으로 몇 대 몇 관계인가?",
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
        label: '방향과 카디널리티 서술',
        placeholder: '예: 부서에서 직원 쪽으로 1:N 관계',
        modelAnswer: '부서에서 직원 쪽으로 1:N 관계',
        matchMode: 'keywords',
        keywordGroups: [['부서'], ['직원'], ['1:n', '1 : n', '일대다', '1:다']]
      }
    ],
    explanation: '개발실(2번 부서)에 여러 직원(박영수, 이민수, 최종호)이 소속되어 있고 직원 릴레이션이 부서번호를 외래키로 가지므로 `부서에서 직원 쪽으로 1:N 관계`입니다.'
  },
  {
    id: 45,
    part: 'PART 2',
    type: 'short',
    ch: '09',
    source: 'Ch09-11, 12, 13',
    prompt: '다음 세 요구 사항에서 각각 해당하는 것을 쓰시오.',
    stimulus: [
      {
        type: 'list',
        items: [
          '(1) "도서관에서는 회원과 도서를 관리한다. 회원은 회원번호, 이름, 연락처를, 도서는 도서번호, 도서명, 출판사를 가진다. 대출이 발생하면 대출일자와 반납예정일을 저장한다." → 개체(Entity) 2가지',
          '(2) "학생은 여러 과목을 수강할 수 있고, 하나의 과목은 여러 학생이 수강할 수 있다. 학생이 과목을 수강하면 수강학기와 성적을 저장한다." → 관계의 속성 2가지',
          '(3) "직원은 반드시 하나의 부서에 소속되어야 한다. 하나의 부서에는 여러 직원이 소속될 수 있지만, 신설 부서에는 아직 소속 직원이 없을 수도 있다." → 매핑 카디널리티와 각 개체의 참여 특성(필수/선택)'
        ]
      }
    ],
    fields: [
      {
        key: 'q1',
        label: '(1) 개체(Entity) 2가지',
        placeholder: '예: 회원, 도서',
        modelAnswer: '회원, 도서',
        matchMode: 'keywords',
        keywordGroups: [['회원'], ['도서']]
      },
      {
        key: 'q2',
        label: '(2) 관계의 속성 2가지',
        placeholder: '예: 수강학기, 성적',
        modelAnswer: '수강학기, 성적',
        matchMode: 'keywords',
        keywordGroups: [['수강학기'], ['성적']]
      },
      {
        key: 'q3',
        label: '(3) 매핑 카디널리티와 참여 특성',
        placeholder: '예: 부서:직원 = 1:N, 직원 필수 참여, 부서 선택 참여',
        modelAnswer: '부서 : 직원 = 1 : N, 직원 필수 참여, 부서 선택 참여',
        matchMode: 'keywords',
        keywordGroups: [['1:n', '1 : n', 'n:1', 'n : 1', '일대다'], ['직원'], ['필수'], ['부서'], ['선택']]
      }
    ],
    explanation: '(1) 관리 대상인 독립 개체는 `회원, 도서`입니다. (2) 수강 관계에 따라 발생하는 속성은 `수강학기, 성적`입니다. (3) 부서:직원 = 1:N이며 직원은 반드시 소속되어야 하므로 `직원 필수 참여`, 신설 부서는 직원이 없을 수 있으므로 `부서 선택 참여`입니다.'
  }
];

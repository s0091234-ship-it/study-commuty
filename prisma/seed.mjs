import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding golf community database...');

  // Clean existing
  await prisma.comment.deleteMany({});
  await prisma.roundingMeta.deleteMany({});
  await prisma.post.deleteMany({});
  await prisma.user.deleteMany({});

  // 1. Create Users
  const admin = await prisma.user.create({
    data: {
      id: 'user-admin',
      name: '박프로 (매니저)',
      email: 'admin@birdieclub.com',
      role: 'admin',
      avatar: '⛳',
      handicap: 72,
      status: 'active',
      createdAt: new Date('2026-01-01'),
    },
  });

  const user1 = await prisma.user.create({
    data: {
      id: 'user-1',
      name: '김버디',
      email: 'kim@birdieclub.com',
      role: 'user',
      avatar: '🏌️‍♂️',
      handicap: 88,
      status: 'active',
      createdAt: new Date('2026-03-12'),
    },
  });

  const user2 = await prisma.user.create({
    data: {
      id: 'user-2',
      name: '이이글',
      email: 'lee@birdieclub.com',
      role: 'user',
      avatar: '🏌️‍♀️',
      handicap: 82,
      status: 'active',
      createdAt: new Date('2026-04-05'),
    },
  });

  const user3 = await prisma.user.create({
    data: {
      id: 'user-3',
      name: '최골린',
      email: 'choi@birdieclub.com',
      role: 'user',
      avatar: '⛳',
      handicap: 104,
      status: 'active',
      createdAt: new Date('2026-05-18'),
    },
  });

  // 2. Create Notice Post
  const noticePost = await prisma.post.create({
    data: {
      id: 'post-1',
      category: 'notice',
      title: '📢 버디클럽 2026 상반기 정기 라운딩 대회 일정 및 참가 안내',
      content: `안녕하세요, 버디클럽 회원 여러분!

2026년 상반기 클럽 챔피언십 및 정기 친선 라운딩 대회가 아래와 같이 개최됩니다.
신페리오 방식으로 진행되어 구력이나 핸디캡에 상관없이 누구나 우승 상품의 주인공이 될 수 있습니다.

■ 일시: 2026년 6월 20일 (토) 07:00 티오프
■ 장소: 곤지암 컨트리클럽 (Lake / Mountain 코스)
■ 참가 자격: 버디클럽 정회원 선착순 40명 (10팀)
■ 참가비: 그린피 + 카트비 + 조식/중식 포함 (상세 공지 확인)
■ 시상: 메달리스트, 신페리오 우승, 롱기스트, 니어리스트, 베스트드레서

많은 관심과 신청 바랍니다! 신청은 댓글 또는 운영진에게 남겨주세요.`,
      authorId: admin.id,
      isPinned: true,
      viewCount: 384,
      likeCount: 42,
      createdAt: new Date('2026-05-20'),
      comments: {
        create: [
          {
            id: 'c-1',
            authorId: user1.id,
            content: '이번에는 꼭 메달리스트 도전해 봅니다! 참가 신청합니다.',
            createdAt: new Date('2026-05-20T10:14:00'),
          },
          {
            id: 'c-2',
            authorId: user2.id,
            content: '대박 기대되네요! 상품 라인업도 알려주세요~',
            createdAt: new Date('2026-05-20T11:30:00'),
          },
        ],
      },
    },
  });

  // 3. Create Rounding Post
  await prisma.post.create({
    data: {
      id: 'post-2',
      category: 'rounding',
      title: '[경기 광주] 5월 마지막 주 주말 07시대 3인 확정 1분 모십니다!',
      content: `이번 주 일요일 오전 시원한 티타임에 한 분 함께하실 골퍼분 구합니다!

현재 30~40대 남성 3명 (핸디 80대 2명, 90대 1명) 확정입니다.
명랑하고 매너 있게 즐겁게 치실 분 환영하며, 초보 골퍼분도 부담 없이 오셔도 됩니다!
골프장에서 뵙거나 강남역 부근에서 카풀 가능합니다.`,
      authorId: user1.id,
      isPinned: false,
      viewCount: 192,
      likeCount: 15,
      createdAt: new Date('2026-05-22'),
      roundingMeta: {
        create: {
          golfCourse: '남촌 CC (이스트 코스)',
          date: '2026-05-31',
          teeTime: '07:24',
          targetHandicap: '80~100타 (명랑 골프 환영)',
          maxParticipants: 4,
          currentParticipants: 3,
          cost: '1/N (그린피 약 24만원)',
          status: 'recruiting',
        },
      },
      comments: {
        create: [
          {
            id: 'c-3',
            authorId: user3.id,
            content: '백돌이도 정말 괜찮을까요? 괜찮으시다면 조인하고 싶습니다!',
            createdAt: new Date('2026-05-22T14:05:00'),
          },
        ],
      },
    },
  });

  // 4. Create Rounding Post 2
  await prisma.post.create({
    data: {
      id: 'post-3',
      category: 'rounding',
      title: '[강원 춘천] 라비에벨CC 올드코스 평일 오후 라운딩 2분 급구 (마감임박)',
      content: `명문 라비에벨 올드코스 황금 티타임입니다!
동반자 한 분이 급한 출장으로 결원이 생겨 2분 긴급 모집합니다.
잔디 상태 최상이고 날씨도 아주 좋을 것 같네요. 편안한 분위기로 치실 분 환영합니다.`,
      authorId: user2.id,
      isPinned: false,
      viewCount: 245,
      likeCount: 19,
      createdAt: new Date('2026-05-23'),
      roundingMeta: {
        create: {
          golfCourse: '라비에벨 CC (올드)',
          date: '2026-06-04',
          teeTime: '13:10',
          targetHandicap: '무관 / 매너 필수',
          maxParticipants: 4,
          currentParticipants: 2,
          cost: '그린피 19만원 + 카트/캐디피 분담',
          status: 'recruiting',
        },
      },
    },
  });

  // 5. Create Gear Post
  await prisma.post.create({
    data: {
      id: 'post-4',
      category: 'gear',
      title: '🏌️‍♂️ 테일러메이드 Qi10 vs 캘러웨이 패러다임 Ai 스모크 실타 솔직 비교',
      content: `두 드라이버 모두 2주간 트랙맨과 필드에서 번갈아 가며 100타 이상 시타해 보았습니다.

1. 관용성(Forgiveness): Qi10 맥스가 빗맞았을 때 사이드 스핀을 잡아주는 느낌이 확연히 우수합니다.
2. 타구음: Ai 스모크가 페이스에 쫀득하게 달라붙었다가 튕겨 나가는 손맛이 인상적입니다.
3. 비거리: 정타 기준으로는 두 클럽 모두 230~240m 수준으로 거의 유사합니다.`,
      authorId: admin.id,
      isPinned: false,
      viewCount: 520,
      likeCount: 68,
      createdAt: new Date('2026-05-19'),
      comments: {
        create: [
          {
            id: 'c-4',
            authorId: user1.id,
            content: '샤프트는 어떤 스펙으로 장착하셨나요? 스윙스피드 몇 기준일까요?',
            createdAt: new Date('2026-05-19T18:20:00'),
          },
        ],
      },
    },
  });

  // 6. Create Free Post
  await prisma.post.create({
    data: {
      id: 'post-5',
      category: 'free',
      title: '오늘 첫 싱글 달성했습니다! 79타 스코어카드 인증합니다 🎉',
      content: `골프 입문 4년 만에 드디어 꿈에 그리던 라베(라이프타임 베스트) 79타 달성했습니다!

전반 38타, 후반 41타로 18홀 내내 퍼팅 감이 너무 좋았습니다.
특히 17번 홀 파3에서 7미터 버디 펏이 들어갈 때 소름이 돋았네요.
밴드 회원님들과 자주 스크린 치고 조인 다니면서 배운 어프로치 팁들이 정말 큰 도움이 되었습니다.`,
      authorId: user2.id,
      isPinned: false,
      viewCount: 310,
      likeCount: 54,
      createdAt: new Date('2026-05-21'),
    },
  });

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

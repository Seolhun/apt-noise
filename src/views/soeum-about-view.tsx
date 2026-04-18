import { SoeumHeader } from '~/shared/ui/soeum-header';

export function SoeumAboutView() {
  return (
    <div className="min-h-dvh bg-background">
      <SoeumHeader />

      <main className="mx-auto w-full max-w-2xl px-4 py-6 space-y-8">
        {/* Value Message */}
        <section className="space-y-4">
          <div className="rounded-2xl bg-primary/10 border border-primary/20 p-5">
            <h2 className="text-lg font-bold text-primary mb-3">층간소음, 참기만 하면 달라지는 게 없어요</h2>
            <div className="text-sm text-muted-foreground space-y-2 leading-relaxed">
              <p>
                소리를 자동으로 기록하고, <strong className="text-foreground">보조자료로 활용할 수 있는 도구</strong>
                예요. 층간소음을 겪으며 직접 만들었어요.
              </p>
              <p>
                기록이 쌓이면 <strong className="text-foreground">막연한 고통이 객관적인 데이터</strong>가 돼요.
                그때부터 다음 단계를 준비할 수 있어요.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold">소음이 감지되면 자동으로 녹음해요</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            법적 기준 초과 여부도 실시간으로 확인할 수 있어요. 잠든 사이에도 빠짐없이 기록돼요.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            앱 설치 없이 브라우저에서 바로 쓸 수 있어요. 스마트폰이든 컴퓨터든 상관없고요.
          </p>
          <p className="text-sm font-medium text-primary leading-relaxed">
            완전 무료. 녹음 데이터는 내 기기에만 저장되고, 개인정보는 수집하지 않아요.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold">주요 기능</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary">-</span>
              실시간 데시벨 측정 (dB(A) 가중치 적용)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">-</span>
              일정 크기 이상 소음 감지 시 자동 녹음
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">-</span>
              간헐적 소음도 하나의 녹음으로 이어서 기록
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">-</span>
              1분 평균(Leq)·최대(Lmax) 수치 자동 계산
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">-</span>
              한국 층간소음 법적 기준 비교 표시
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">-</span>
              녹음 파일 재생 및 다운로드
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold">공식 측정이 필요할 때</h2>
          <div className="text-sm text-muted-foreground space-y-3">
            <p>
              이웃사이센터(1661-2642)에 신청하면 <strong className="text-foreground">무료로 정밀 측정기를 설치</strong>
              해 줘요. 그 결과는 법적 효력이 있어요.
            </p>
            <p>소음측정으로 미리 패턴을 파악하고 녹음을 모아두면, 정밀 측정 신청할 때 보조자료로 활용할 수 있어요.</p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold">알아두세요</h2>
          <div className="p-4 rounded-2xl bg-muted/50 border border-border">
            <p className="text-sm leading-relaxed">
              스마트폰 측정값은 추정치예요. <strong>일상 모니터링과 보조자료 수집</strong>용으로 활용해 주세요. 공식
              기록이 필요하면 이웃사이센터의 무료 정밀 측정을 이용할 수 있어요.
            </p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold">개인정보 처리방침</h2>
          <div className="text-sm text-muted-foreground space-y-3">
            <p>개인정보는 수집하지 않아요.</p>
            <p>마이크 입력은 기기 내에서만 처리되고, 서버로 전송되지 않아요. 녹음 파일도 내 기기에만 저장돼요.</p>
            <p>Google AdSense를 통해 광고가 표시될 수 있으며, 이 경우 Google의 개인정보 처리방침이 적용돼요.</p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold">이용약관</h2>
          <div className="text-sm text-muted-foreground space-y-3">
            <p>서비스를 이용하면 아래 내용에 동의한 것으로 봐요.</p>
            <ul className="space-y-2 pl-4">
              <li>- 측정값은 참고용이며, 법적 효력은 없어요.</li>
              <li>- 서비스 이용으로 인한 손해에 대해 책임지지 않아요.</li>
              <li>- 녹음 기능 사용 시 관련 법규(도청 금지법 등)를 지켜주세요.</li>
            </ul>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold">문의·제안</h2>
          <p className="text-sm text-muted-foreground">불편한 점이나 개선 아이디어가 있으면 편하게 메일 보내주세요.</p>
          <a
            href="mailto:snowforest151231@gmail.com?subject=[소음측정] 문의/제안"
            className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
          >
            snowforest151231@gmail.com
          </a>
        </section>
      </main>
    </div>
  );
}

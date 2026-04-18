import { SoeumHeader } from '~/shared/ui/soeum-header';

export function SoeumGuideView() {
  return (
    <div className="min-h-dvh bg-background">
      <SoeumHeader />

      <main className="mx-auto w-full max-w-2xl px-4 py-6 space-y-8">
        <section className="space-y-4">
          <h2 className="text-xl font-bold">빠른 시작</h2>
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-card border border-border">
              <h3 className="font-semibold">1. 모니터링 시작</h3>
              <p className="text-sm text-muted-foreground mt-1">
                초록색 모니터링 시작 버튼을 눌러 소음 측정을 시작합니다. 처음 사용 시 마이크 권한을 허용해야 합니다.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-card border border-border">
              <h3 className="font-semibold">2. 임계값 설정</h3>
              <p className="text-sm text-muted-foreground mt-1">
                설정에서 감지 임계값을 조정합니다. 기본값은 70dB이며, 이 값을 초과하면 자동으로 녹음이 시작됩니다.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-card border border-border">
              <h3 className="font-semibold">3. 자동 녹음</h3>
              <p className="text-sm text-muted-foreground mt-1">
                자동 녹음이 켜져 있으면 임계값 초과 시 자동으로 녹음됩니다. 소음이 멈추면 설정된 유지 시간 후 녹음이
                종료됩니다.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-card border border-border">
              <h3 className="font-semibold">4. 파일 저장</h3>
              <p className="text-sm text-muted-foreground mt-1">
                녹음된 파일은 목록에서 확인할 수 있습니다. 재생, 개별 다운로드, 전체 다운로드가 가능합니다.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold">설정 상세 설명</h2>
          <div className="space-y-3 text-sm">
            <div className="p-4 rounded-2xl bg-card border border-border">
              <h3 className="font-semibold">감지 임계값 (20~110 dB)</h3>
              <p className="text-muted-foreground mt-1">
                이 값을 초과하면 소음으로 감지합니다. 층간소음 기준에 맞춰 설정하세요.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-card border border-border">
              <h3 className="font-semibold">녹음 유지 시간 (5~60초)</h3>
              <p className="text-muted-foreground mt-1">
                소음이 멈춘 후 이 시간이 지나야 녹음이 종료됩니다. 간헐적 소음도 하나의 파일로 이어서 녹음됩니다.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-card border border-border">
              <h3 className="font-semibold">캘리브레이션 (-30~+30 dB)</h3>
              <p className="text-muted-foreground mt-1">
                교정된 측정기와 비교해서 값을 보정할 수 있습니다. 기본값 94dB는 1Pa = 94dB SPL 기준입니다.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold">자주 묻는 질문</h2>
          <div className="space-y-3 text-sm">
            <div className="p-4 rounded-2xl bg-card border border-border">
              <h3 className="font-semibold">Q: 측정값이 정확한가요?</h3>
              <p className="text-muted-foreground mt-1">
                A: 스마트폰 마이크는 교정되지 않아 참고용입니다. 법적 효력이 필요하면 환경부 인증 측정기를 사용하세요.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-card border border-border">
              <h3 className="font-semibold">Q: 백그라운드에서도 작동하나요?</h3>
              <p className="text-muted-foreground mt-1">
                A: 브라우저 제한으로 백그라운드 작동이 제한됩니다. 화면을 켜둔 상태로 사용하세요.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-card border border-border">
              <h3 className="font-semibold">Q: 녹음 파일은 어디에 저장되나요?</h3>
              <p className="text-muted-foreground mt-1">
                A: 브라우저 메모리에 임시 저장됩니다. 페이지를 닫으면 사라지니 반드시 다운로드하세요. 데스크톱
                Chrome에서는 저장 폴더를 지정할 수 있습니다.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-card border border-border">
              <h3 className="font-semibold">Q: 소리가 잘 안 잡혀요</h3>
              <p className="text-muted-foreground mt-1">
                A: 스마트폰/태블릿 내장 마이크는 감도가 낮을 수 있습니다. 설정에서 &quot;자동 보정&quot; 버튼을
                눌러보세요. 그래도 부족하면{' '}
                <a
                  href="https://link.coupang.com/a/d4USkZ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  외장 콘덴서 마이크
                </a>
                를 USB로 연결하면 훨씬 정확하게 측정됩니다. 실제로 외장 마이크 연결 후 측정 정확도가 크게
                향상되었습니다.
              </p>
              <a
                href="https://link.coupang.com/a/d4USkZ"
                target="_blank"
                rel="noopener noreferrer"
                className="block mt-3"
              >
                <img
                  src="/mic-recommend.jpg"
                  alt="추천 외장 콘덴서 마이크"
                  className="w-24 h-24 rounded-lg object-cover border border-border"
                />
              </a>
              <p className="text-muted-foreground/50 mt-2 text-xs">
                이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-card border border-border">
              <h3 className="font-semibold">Q: 노래/TV 소리는 왜 안 잡히나요?</h3>
              <p className="text-muted-foreground mt-1">
                A: 같은 기기에서 재생되는 소리는 마이크에 안 잡힙니다. 마이크는 공기를 통해 전달되는 물리적 소리만
                측정합니다. 층간소음(발걸음, 충격음)은 잘 잡힙니다.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

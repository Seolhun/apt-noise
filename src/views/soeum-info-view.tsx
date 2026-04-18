import { SoeumHeader } from '~/shared/ui/soeum-header';

export function SoeumInfoView() {
  return (
    <div className="min-h-dvh bg-background">
      <SoeumHeader />

      <main className="mx-auto w-full max-w-2xl px-4 py-6 space-y-8">
        <section className="space-y-4">
          <h2 className="text-xl font-bold">층간소음 법적 기준</h2>
          <p className="text-sm text-muted-foreground">공동주택 층간소음의 범위와 기준에 관한 규칙 (국토교통부령)</p>

          <div className="rounded-2xl bg-card border border-border overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">구분</th>
                  <th className="px-4 py-3 text-center font-semibold">
                    주간
                    <br />
                    (06~22시)
                  </th>
                  <th className="px-4 py-3 text-center font-semibold">
                    야간
                    <br />
                    (22~06시)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="px-4 py-3">직접충격소음 1분 Leq</td>
                  <td className="px-4 py-3 text-center font-mono">39 dB(A)</td>
                  <td className="px-4 py-3 text-center font-mono">34 dB(A)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">직접충격소음 Lmax</td>
                  <td className="px-4 py-3 text-center font-mono">57 dB(A)</td>
                  <td className="px-4 py-3 text-center font-mono">52 dB(A)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">공기전달소음 5분 Leq</td>
                  <td className="px-4 py-3 text-center font-mono">45 dB(A)</td>
                  <td className="px-4 py-3 text-center font-mono">40 dB(A)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold">용어 설명</h2>
          <div className="space-y-3 text-sm">
            <div className="p-4 rounded-2xl bg-card border border-border">
              <h3 className="font-semibold">직접충격소음</h3>
              <p className="text-muted-foreground mt-1">
                뛰거나 걷는 동작 등으로 인해 발생하는 소음. 바닥 충격음이라고도 합니다.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-card border border-border">
              <h3 className="font-semibold">공기전달소음</h3>
              <p className="text-muted-foreground mt-1">TV, 음악, 대화 등 공기를 통해 전달되는 소음입니다.</p>
            </div>
            <div className="p-4 rounded-2xl bg-card border border-border">
              <h3 className="font-semibold">Leq (등가소음도)</h3>
              <p className="text-muted-foreground mt-1">
                측정 시간 동안의 평균 소음 레벨입니다. 직접충격소음은 1분간, 공기전달소음은 5분간 측정합니다.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-card border border-border">
              <h3 className="font-semibold">Lmax (최고소음도)</h3>
              <p className="text-muted-foreground mt-1">
                측정 시간 동안의 최대 소음 레벨입니다. 1시간에 3회 이상 기준 초과 시 위반으로 봅니다.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-card border border-border">
              <h3 className="font-semibold">dB(A)</h3>
              <p className="text-muted-foreground mt-1">
                사람의 귀가 느끼는 감도를 보정한 데시벨입니다. A-가중치가 적용된 측정값입니다.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold">관련 기관</h2>
          <div className="space-y-3">
            <div className="p-4 rounded-2xl bg-card border border-border space-y-2">
              <h3 className="font-semibold">이웃사이센터 (층간소음)</h3>
              <p className="text-sm text-muted-foreground">층간소음 상담, 중재 및 온라인 신청</p>
              <div className="flex flex-col gap-1.5">
                <a href="tel:1661-2642" className="text-sm text-primary font-mono hover:underline">
                  1661-2642
                </a>
                <a
                  href="https://floor.noiseinfo.or.kr/floornoise/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-primary hover:underline"
                >
                  floor.noiseinfo.or.kr
                </a>
              </div>
            </div>
            <a
              href="https://ecc.me.go.kr"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 rounded-2xl bg-card border border-border hover:bg-muted/50 transition-colors"
            >
              <h3 className="font-semibold">환경분쟁조정위원회</h3>
              <p className="text-sm text-muted-foreground mt-1">소음 피해 분쟁 조정 및 중재 신청</p>
              <span className="text-xs text-primary mt-1 inline-block">ecc.me.go.kr</span>
            </a>
            <div className="p-4 rounded-2xl bg-card border border-border">
              <h3 className="font-semibold">측정 시 참고사항</h3>
              <p className="text-sm text-muted-foreground mt-1">
                공식 측정은 바닥에서 1.2~1.5m 높이에서 진행합니다. 창문과 문을 닫은 상태에서 측정하세요.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

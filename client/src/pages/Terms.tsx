export default function Terms() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold font-mono">使用條款</h1>
        </div>
      </div>

      {/* Content */}
      <div className="container max-w-4xl mx-auto px-4 py-12">
        <div className="prose prose-invert max-w-none">
          <h2>Red Star OS 3.0 繁體中文解鎖版 - 使用條款</h2>
          
          <p>最後更新：2026 年 1 月 21 日</p>

          <h3>1. 接受條款</h3>
          <p>
            通過訪問和使用本網站及下載 Red Star OS 3.0 繁體中文解鎖版，您同意受本使用條款的約束。
            如果您不同意這些條款，請勿使用本網站或下載本軟體。
          </p>

          <h3>2. 軟體許可</h3>
          <p>
            Red Star OS 3.0 繁體中文解鎖版是基於原始 Red Star OS 3.0 的修改版本。
            本軟體按「現狀」提供，不提供任何明示或暗示的保證。
          </p>

          <h3>3. 使用限制</h3>
          <p>您同意不會：</p>
          <ul>
            <li>將本軟體用於任何非法目的</li>
            <li>未經授權修改或逆向工程本軟體</li>
            <li>將本軟體用於任何商業目的</li>
            <li>將本軟體與其他軟體捆綁銷售</li>
          </ul>

          <h3>4. 免責聲明</h3>
          <p>
            本軟體按「現狀」提供。我們不對任何直接、間接、附帶或後果性損害承擔責任，
            包括但不限於數據丟失、業務中斷或其他損失。
          </p>

          <h3>5. 知識產權</h3>
          <p>
            Red Star OS 是朝鮮民主主義人民共和國的產品。
            本修改版本保留所有原始知識產權聲明。
          </p>

          <h3>6. 修改條款</h3>
          <p>
            我們保留隨時修改這些條款的權利。您的持續使用表示您接受任何修改。
          </p>

          <h3>7. 準據法</h3>
          <p>
            本條款受適用法律管轄。任何爭議應通過友好協商解決。
          </p>

          <h3>8. 聯絡我們</h3>
          <p>
            如有任何問題，請通過 Discord 社群聯絡我們：
            <a href="https://discord.gg/WRj2vRqtdt" className="text-primary hover:text-primary/80">
              https://discord.gg/WRj2vRqtdt
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

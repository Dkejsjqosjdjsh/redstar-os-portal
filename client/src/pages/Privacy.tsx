export default function Privacy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold font-mono">隱私權政策</h1>
        </div>
      </div>

      {/* Content */}
      <div className="container max-w-4xl mx-auto px-4 py-12">
        <div className="prose prose-invert max-w-none">
          <h2>Red Star OS 3.0 繁體中文解鎖版 - 隱私權政策</h2>
          
          <p>最後更新：2026 年 1 月 21 日</p>

          <h3>1. 隱私政策概述</h3>
          <p>
            我們致力於保護您的隱私。本隱私政策解釋了我們如何收集、使用和保護您的信息。
          </p>

          <h3>2. 我們收集的信息</h3>
          <p>
            本網站不收集個人信息。我們不使用 Cookie、追蹤器或任何形式的用戶追蹤。
            下載統計由 GitHub 自動記錄，不涉及個人識別信息。
          </p>

          <h3>3. 第三方服務</h3>
          <p>
            本網站使用以下第三方服務：
          </p>
          <ul>
            <li><strong>GitHub</strong> - 用於託管代碼和文件。請參閱 GitHub 隱私政策。</li>
            <li><strong>Discord</strong> - 用於社群支援。請參閱 Discord 隱私政策。</li>
          </ul>

          <h3>4. 軟體隱私</h3>
          <p>
            Red Star OS 3.0 繁體中文解鎖版是一個本地操作系統。
            本修改版本移除了原始系統中的監控機制，確保您的隱私和自由。
          </p>

          <h3>5. 數據安全</h3>
          <p>
            我們採取適當措施保護您的信息安全。
            但是，互聯網傳輸不是 100% 安全的，我們不能保證絕對安全。
          </p>

          <h3>6. 兒童隱私</h3>
          <p>
            本網站和軟體不針對 13 歲以下的兒童。
            我們不會故意收集 13 歲以下兒童的信息。
          </p>

          <h3>7. 政策更新</h3>
          <p>
            我們可能會不時更新本隱私政策。
            任何重大變更將通過本網站通知。
          </p>

          <h3>8. 聯絡我們</h3>
          <p>
            如有任何隱私問題，請通過 Discord 社群聯絡我們：
            <a href="https://discord.gg/WRj2vRqtdt" className="text-primary hover:text-primary/80">
              https://discord.gg/WRj2vRqtdt
            </a>
          </p>

          <h3>9. 國際隱私法</h3>
          <p>
            本隱私政策旨在符合國際隱私標準，包括 GDPR 和其他適用的數據保護法律。
          </p>
        </div>
      </div>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, FileText, Github, Shield, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">★</span>
            </div>
            <span className="font-mono font-bold text-lg">Red Star OS</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#download" className="text-sm text-muted-foreground hover:text-foreground transition">
              下載
            </a>
            <a href="#docs" className="text-sm text-muted-foreground hover:text-foreground transition">
              文件
            </a>
            <a href="https://discord.gg/WRj2vRqtdt" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition">
              Discord
            </a>
            <a href="https://github.com/Dkejsjqosjdjsh/redstar-os-portal" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition">
              GitHub
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: "url('/images/hero-background.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background" />

        <div className="container max-w-6xl mx-auto px-4 py-24 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold font-mono mb-6 leading-tight">
              Red Star OS 3.0
              <br />
              <span className="text-primary">繁體中文解鎖版</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              一個經過深度修改的 Red Star OS 3.0 Server 安裝鏡像，提供完整的繁體中文支援，並移除系統內建的監控與限制機制。
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://github.com/Dkejsjqosjdjsh/redstar-os-releases/raw/main/releases/v1.0/RedStar_3.0_Server_zh_TW_Unlocked.iso" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold w-full">
                  <Download className="w-5 h-5 mr-2" />
                  下載 ISO (814 MB)
                </Button>
              </a>
              <a href="#docs">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border hover:bg-card text-foreground w-full"
                >
                  <FileText className="w-5 h-5 mr-2" />
                  查看文件
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="about" className="py-20 border-t border-border">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold font-mono mb-12">核心特性</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Zap className="w-6 h-6" />,
                title: "繁體中文支援",
                description: "系統安裝過程中即可選擇繁體中文作為介面語言，完整的語言包整合。",
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: "監控機制移除",
                description: "徹底移除 rssmon、intcheck-server 等監控套件，系統完全由您控制。",
              },
              {
                icon: <Github className="w-6 h-6" />,
                title: "SELinux 停用",
                description: "預設停用 SELinux 強制存取控制，允許執行未經官方簽署的修改內容。",
              },
            ].map((feature, idx) => (
              <Card
                key={idx}
                className="bg-card border-border p-6 hover:border-primary/50 transition-all duration-200 hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="w-12 h-12 bg-primary/10 rounded flex items-center justify-center mb-4 text-primary">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 border-t border-border bg-card/30">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold font-mono mb-12">下載資源</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* ISO Download */}
            <Card className="bg-card border-border p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold mb-2">ISO 安裝鏡像</h3>
                  <p className="text-sm text-muted-foreground">完整的修改版本，開箱即用</p>
                </div>
                <Download className="w-6 h-6 text-primary" />
              </div>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">檔案大小</span>
                  <span className="font-mono">814 MB</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">版本</span>
                  <span className="font-mono">3.0 Server</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">SHA256</span>
                  <span className="font-mono text-xs truncate">
                    [校驗和]
                  </span>
                </div>
              </div>
              <a href="https://github.com/Dkejsjqosjdjsh/redstar-os-releases/raw/main/releases/v1.0/RedStar_3.0_Server_zh_TW_Unlocked.iso" target="_blank" rel="noopener noreferrer" className="w-full">
                <Button className="w-full bg-primary hover:bg-primary/90">
                  下載 ISO 檔案
                </Button>
              </a>
            </Card>

            {/* Language Pack */}
            <Card className="bg-card border-border p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold mb-2">繁體中文語言包</h3>
                  <p className="text-sm text-muted-foreground">用於已安裝系統的手動升級</p>
                </div>
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">檔案大小</span>
                  <span className="font-mono">5.1 MB (ZIP)</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">格式</span>
                  <span className="font-mono">ZIP / TAR.GZ</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">版本</span>
                  <span className="font-mono">v1.0</span>
                </div>
              </div>
              <a href="https://github.com/Dkejsjqosjdjsh/redstar-os-releases/raw/main/releases/v1.0/RedStarOS_3.0_zh_TW_LangPack_v1.0.zip" target="_blank" rel="noopener noreferrer" className="w-full">
                <Button variant="outline" className="w-full border-border hover:bg-card text-foreground">
                  下載語言包
                </Button>
              </a>
            </Card>
          </div>
        </div>
      </section>

      {/* Technical Details Section */}
      <section id="docs" className="py-20 border-t border-border">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold font-mono mb-12">技術細節</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                修改內容
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-3">
                  <span className="text-primary">▸</span>
                  <span>在 initrd 中注入繁體中文 locale 定義</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary">▸</span>
                  <span>移除 rssmon、intcheck-server、fipscheck 套件</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary">▸</span>
                  <span>修改啟動參數加入 selinux=0 與 nosigcheck</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary">▸</span>
                  <span>重新生成 RPM 倉庫索引 (repodata)</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                安裝建議
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-3">
                  <span className="text-primary">▸</span>
                  <span>建議在虛擬機環境中安裝測試</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary">▸</span>
                  <span>安裝時選擇「繁體中文」作為系統語言</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary">▸</span>
                  <span>系統啟動後 SELinux 將自動停用</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary">▸</span>
                  <span>完整控制系統，無內建監控限制</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Documentation Links */}
          <div className="mt-12 grid md:grid-cols-3 gap-4">
            {[
              { title: "安裝指南", desc: "詳細的安裝步驟與配置說明" },
              { title: "技術文件", desc: "系統修改的技術細節與原理" },
              { title: "常見問題", desc: "安裝與使用過程中的常見問題解答" },
            ].map((doc, idx) => (
              <Card
                key={idx}
                className="bg-card border-border p-4 hover:border-primary/50 cursor-pointer transition-all"
              >
                <h4 className="font-semibold mb-2">{doc.title}</h4>
                <p className="text-xs text-muted-foreground">{doc.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/30 py-12">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">關於</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#about" className="hover:text-foreground transition">專案介紹</a></li>
                <li><a href="#docs" className="hover:text-foreground transition">技術細節</a></li>
                <li><a href="https://github.com/Dkejsjqosjdjsh/redstar-os-releases" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition">修改日誌</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">資源</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#download" className="hover:text-foreground transition">下載</a></li>
                <li><a href="#docs" className="hover:text-foreground transition">文件</a></li>
                <li><a href="/docs" className="hover:text-foreground transition">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">社群</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="https://github.com/Dkejsjqosjdjsh/redstar-os-releases" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition">GitHub</a></li>
                <li><a href="https://discord.gg/WRj2vRqtdt" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition">Discord</a></li>
                <li><a href="https://github.com/Dkejsjqosjdjsh/redstar-os-releases/issues" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition">報告問題</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">法律</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="/privacy" className="hover:text-foreground transition">隱私政策</a></li>
                <li><a href="/terms" className="hover:text-foreground transition">使用條款</a></li>
                <li><a href="https://github.com/Dkejsjqosjdjsh/redstar-os-releases/blob/main/README.md" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition">許可證</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>© 2026 Red Star OS Portal. 僅供技術研究與教育用途使用。</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

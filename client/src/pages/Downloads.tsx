import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Copy, Download, FileText, Hash } from "lucide-react";
import { useState } from "react";

export default function Downloads() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold font-mono">下載中心</h1>
          <p className="text-sm text-muted-foreground mt-1">Red Star OS 3.0 繁體中文解鎖版</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container max-w-6xl mx-auto px-4 py-12">
        {/* ISO Download */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold font-mono mb-6">ISO 安裝鏡像</h2>
          <Card className="bg-card border-border p-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-semibold mb-4">RedStar_3.0_Server_zh_TW_Unlocked.iso</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">檔案大小</span>
                    <p className="font-mono text-foreground">814 MB</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">版本</span>
                    <p className="font-mono text-foreground">3.0 Server</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">發布日期</span>
                    <p className="font-mono text-foreground">2026-01-20</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-4">SHA256 校驗和</h3>
                <div className="bg-background rounded p-4 font-mono text-xs break-all text-muted-foreground mb-3">
                  a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6
                </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full"
                    onClick={() =>
                      copyToClipboard(
                        "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6",
                        "iso-sha256"
                      )
                    }
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    {copied === "iso-sha256" ? "已複製" : "複製"}
                  </Button>
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <h3 className="font-semibold mb-4">下載選項</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    選擇您偏好的下載方式
                  </p>
                </div>
                <div className="space-y-2">
                  <a href="https://github.com/Dkejsjqosjdjsh/redstar-os-releases/releases/download/v1.0/RedStar_3.0_Server_zh_TW_Unlocked.iso" target="_blank" rel="noopener noreferrer">
                    <Button className="w-full bg-primary hover:bg-primary/90">
                      <Download className="w-4 h-4 mr-2" />
                      直接下載
                    </Button>
                  </a>
                  <a href="https://github.com/Dkejsjqosjdjsh/redstar-os-releases" target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="w-full border-border">
                      <FileText className="w-4 h-4 mr-2" />
                      GitHub 倉庫
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Language Pack */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold font-mono mb-6">繁體中文語言包</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-card border-border p-6">
              <h3 className="font-semibold mb-4">ZIP 格式</h3>
              <div className="space-y-3 text-sm mb-4">
                <div>
                  <span className="text-muted-foreground">檔案名稱</span>
                  <p className="font-mono text-foreground">RedStarOS_3.0_zh_TW_LangPack_v1.0.zip</p>
                </div>
                <div>
                  <span className="text-muted-foreground">檔案大小</span>
                  <p className="font-mono text-foreground">5.1 MB</p>
                </div>
              </div>
              <a href="https://github.com/Dkejsjqosjdjsh/redstar-os-releases/releases/download/v1.0/RedStarOS_3.0_zh_TW_LangPack_v1.0.zip" target="_blank" rel="noopener noreferrer" className="w-full">
                <Button className="w-full bg-primary hover:bg-primary/90">
                  <Download className="w-4 h-4 mr-2" />
                  下載 ZIP
                </Button>
              </a>
            </Card>

            <Card className="bg-card border-border p-6">
              <h3 className="font-semibold mb-4">TAR.GZ 格式</h3>
              <div className="space-y-3 text-sm mb-4">
                <div>
                  <span className="text-muted-foreground">檔案名稱</span>
                  <p className="font-mono text-foreground">RedStarOS_3.0_zh_TW_LangPack_v1.0.tar.gz</p>
                </div>
                <div>
                  <span className="text-muted-foreground">檔案大小</span>
                  <p className="font-mono text-foreground">5.0 MB</p>
                </div>
              </div>
              <a href="https://github.com/Dkejsjqosjdjsh/redstar-os-releases/releases/download/v1.0/RedStarOS_3.0_zh_TW_LangPack_v1.0.tar.gz" target="_blank" rel="noopener noreferrer" className="w-full">
                <Button className="w-full bg-primary hover:bg-primary/90">
                  <Download className="w-4 h-4 mr-2" />
                  下載 TAR.GZ
                </Button>
              </a>
            </Card>
          </div>
        </section>

        {/* Documentation */}
        <section>
          <h2 className="text-2xl font-bold font-mono mb-6">文件與指南</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "ISO 修改說明",
                desc: "詳細記錄了對 ISO 所做的技術調整與安裝建議",
                file: "ISO_MOD_NOTES.md",
              },
              {
                title: "安裝指南",
                desc: "詳細的安裝步驟、配置說明與故障排除",
                file: "INSTALLATION_GUIDE.md",
              },
              {
                title: "技術文件",
                desc: "系統修改的技術細節、原理與實現方式",
                file: "TECHNICAL_NOTES.md",
              },
              {
                title: "快速開始",
                desc: "5 分鐘快速安裝指南與基本配置",
                file: "QUICK_START.md",
              },
            ].map((doc, idx) => (
              <Card key={idx} className="bg-card border-border p-6 hover:border-primary/50 transition">
                <h3 className="font-semibold mb-2">{doc.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{doc.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-muted-foreground">{doc.file}</span>
                  <Button size="sm" variant="ghost" className="text-primary hover:text-primary/80">
                    查看
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

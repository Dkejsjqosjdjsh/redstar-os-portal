import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle, CheckCircle, Info } from "lucide-react";

export default function Documentation() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold font-mono">技術文件</h1>
          <p className="text-sm text-muted-foreground mt-1">Red Star OS 3.0 繁體中文解鎖版</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container max-w-4xl mx-auto px-4 py-12">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-card border border-border">
            <TabsTrigger value="overview">概述</TabsTrigger>
            <TabsTrigger value="install">安裝</TabsTrigger>
            <TabsTrigger value="technical">技術</TabsTrigger>
            <TabsTrigger value="faq">常見問題</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6 mt-6">
            <Card className="bg-card border-border p-6">
              <h2 className="text-2xl font-bold font-mono mb-4">專案概述</h2>
              <div className="space-y-4 text-sm leading-relaxed">
                <p className="text-muted-foreground">
                  Red Star OS 3.0 Server 繁體中文解鎖版是一個經過深度修改的 Red Star OS 3.0 Server 安裝鏡像。本專案旨在為使用者提供完整的繁體中文支援，同時移除系統內建的監控與限制機制。
                </p>
                <p className="text-muted-foreground">
                  原始的 Red Star OS 是一個基於 Fedora Linux 的作業系統，使用 KDE 桌面環境。系統預設為朝鮮語，內建英語支援。本修改版本在保留系統核心功能的同時，整合了繁體中文語言支援，並移除了系統內建的監控服務。
                </p>
              </div>

              <div className="mt-8 space-y-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  核心特性
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="text-primary">✓</span>
                    <span>完整的繁體中文語言支援，安裝時即可選擇</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary">✓</span>
                    <span>移除 rssmon、intcheck-server、fipscheck 等監控套件</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary">✓</span>
                    <span>預設停用 SELinux，允許執行未經簽署的修改內容</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary">✓</span>
                    <span>系統完全由使用者控制，無內建限制</span>
                  </li>
                </ul>
              </div>
            </Card>
          </TabsContent>

          {/* Installation Tab */}
          <TabsContent value="install" className="space-y-6 mt-6">
            <Card className="bg-card border-border p-6">
              <h2 className="text-2xl font-bold font-mono mb-4">安裝指南</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
                    準備安裝媒體
                  </h3>
                  <p className="text-sm text-muted-foreground ml-8">
                    下載 ISO 檔案後，使用 Rufus、Etcher 或其他 USB 燒錄工具將 ISO 寫入 USB 隨身碟。建議使用 8GB 或更大的 USB 隨身碟。
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span>
                    啟動系統
                  </h3>
                  <p className="text-sm text-muted-foreground ml-8">
                    將 USB 隨身碟插入目標電腦，重新啟動並從 USB 啟動。根據電腦型號，可能需要按 F12、DEL、ESC 等按鍵進入啟動選單。
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-xs">3</span>
                    選擇語言
                  </h3>
                  <p className="text-sm text-muted-foreground ml-8">
                    在安裝程式的語言選擇介面中，應可看到「繁體中文」選項。選擇繁體中文作為系統語言，然後繼續安裝流程。
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-xs">4</span>
                    完成安裝
                  </h3>
                  <p className="text-sm text-muted-foreground ml-8">
                    按照安裝程式的提示完成系統安裝。安裝完成後重新啟動，系統將使用繁體中文介面啟動。
                  </p>
                </div>
              </div>

              <div className="mt-8 p-4 bg-background rounded border border-border flex gap-3">
                <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-sm text-muted-foreground">
                  <p className="font-semibold text-foreground mb-1">重要提醒</p>
                  <p>強烈建議先在虛擬機環境中安裝測試，以熟悉安裝流程。由於系統內建的防火牆規則可能依然嚴格，建議在隔離網路環境中使用。</p>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Technical Tab */}
          <TabsContent value="technical" className="space-y-6 mt-6">
            <Card className="bg-card border-border p-6">
              <h2 className="text-2xl font-bold font-mono mb-4">技術細節</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3">修改內容</h3>
                  <div className="space-y-3 text-sm">
                    <div className="p-3 bg-background rounded border border-border">
                      <p className="font-mono text-xs text-muted-foreground mb-2">1. 語言支援整合</p>
                      <p className="text-muted-foreground">
                        修改了啟動鏡像（initrd）中的語言配置表，將繁體中文 (zh_TW) 直接注入安裝程式。修改了 lang-table 檔案，新增繁體中文相關的語言配置項目。
                      </p>
                    </div>
                    <div className="p-3 bg-background rounded border border-border">
                      <p className="font-mono text-xs text-muted-foreground mb-2">2. 監控機制移除</p>
                      <p className="text-muted-foreground">
                        從安裝源中刪除了 rssmon（系統監控）、intcheck-server（完整性檢查）以及 fipscheck 等關鍵監控套件。重新生成了軟體倉庫索引（repodata），確保安裝過程不會因為缺少這些套件而中斷。
                      </p>
                    </div>
                    <div className="p-3 bg-background rounded border border-border">
                      <p className="font-mono text-xs text-muted-foreground mb-2">3. 系統限制解鎖</p>
                      <p className="text-muted-foreground">
                        在啟動引導參數中預設加入 selinux=0 和 nosigcheck。這意味著系統啟動後將自動停用 SELinux 強制存取控制，並允許執行未經官方簽署的修改內容。
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">系統驗證</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    安裝完成後，可執行以下命令驗證系統狀態：
                  </p>
                  <div className="space-y-2 text-xs">
                    <div className="p-3 bg-background rounded border border-border font-mono">
                      <p className="text-muted-foreground">$ getenforce</p>
                      <p className="text-primary mt-1">Disabled</p>
                    </div>
                    <div className="p-3 bg-background rounded border border-border font-mono">
                      <p className="text-muted-foreground">$ locale</p>
                      <p className="text-primary mt-1">zh_TW.UTF-8</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* FAQ Tab */}
          <TabsContent value="faq" className="space-y-6 mt-6">
            <div className="space-y-4">
              {[
                {
                  q: "我可以在實體機器上安裝嗎？",
                  a: "可以，但建議先在虛擬機中測試。由於系統內建的防火牆規則可能依然嚴格，建議在隔離網路環境中使用。",
                },
                {
                  q: "安裝後如何確認繁體中文已啟用？",
                  a: "進入系統後，檢查系統語言設定。可在系統設定中查看當前語言為「繁體中文」，或執行 locale 命令確認。",
                },
                {
                  q: "SELinux 被停用會有安全風險嗎？",
                  a: "SELinux 是一個強制存取控制系統。停用它會降低系統的強制安全性，但不影響一般的檔案權限控制。建議在隔離環境中使用。",
                },
                {
                  q: "我可以重新啟用 SELinux 嗎？",
                  a: "可以。執行 sudo setenforce 1 或編輯 /etc/selinux/config 檔案，將 SELINUX=disabled 改為 SELINUX=enforcing，然後重新啟動。",
                },
                {
                  q: "如何驗證 ISO 檔案的完整性？",
                  a: "下載 ISO 檔案後，執行 sha256sum 命令並與提供的校驗和比對。若校驗和相符，表示檔案完整無損。",
                },
                {
                  q: "語言包可以用於已安裝的系統嗎？",
                  a: "可以。如果您已安裝原始的 Red Star OS，可下載語言包並執行安裝腳本以添加繁體中文支援。",
                },
              ].map((item, idx) => (
                <Card key={idx} className="bg-card border-border p-6">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-primary" />
                    {item.q}
                  </h3>
                  <p className="text-sm text-muted-foreground ml-7">{item.a}</p>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

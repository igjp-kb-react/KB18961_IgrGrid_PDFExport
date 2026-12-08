import { Suspense, use } from "react";
import {
  IgrColumn,
  IgrGrid,
  IgrGridToolbar,
  IgrGridToolbarActions,
  IgrGridToolbarExporter,
} from "@infragistics/igniteui-react-grids";
import { notoSansJpBase64 } from "./notoSansJpFont";

const employees = [
  { id: 1, name: "田中 太郎", department: "エンジニアリング", position: "シニア開発者", salary: 9500000, hireDate: new Date(2020, 0, 15) },
  { id: 2, name: "佐藤 花子", department: "デザイン", position: "UXデザイナー", salary: 8500000, hireDate: new Date(2019, 5, 1) },
  { id: 3, name: "鈴木 一郎", department: "エンジニアリング", position: "テックリード", salary: 11000000, hireDate: new Date(2018, 2, 10) },
  { id: 4, name: "高橋 美咲", department: "マーケティング", position: "マーケティングマネージャー", salary: 9000000, hireDate: new Date(2021, 8, 20) },
  { id: 5, name: "伊藤 健太", department: "エンジニアリング", position: "ジュニア開発者", salary: 6500000, hireDate: new Date(2023, 1, 5) },
  { id: 6, name: "渡辺 恵子", department: "人事", position: "人事スペシャリスト", salary: 7500000, hireDate: new Date(2022, 4, 12) },
];

// エクスポートのイベント引数の型には、PDF 用の customFont が含まれていない
type PdfExporterOptions = {
  fileName: string;
  customFont?: { name: string; data: string };
};

const PdfExporter = () => {
  // フォントを読み込み終わるまで、ここで描画が中断される
  const fontBase64 = use(notoSansJpBase64);
  if (!fontBase64) return null;

  // PDF エクスポートの開始時に、日本語に対応したフォントをカスタムフォントとして設定する
  const handleExportStarted = (event: CustomEvent) => {
    const options = event.detail.options as PdfExporterOptions;
    if (options.fileName.endsWith(".pdf")) {
      options.customFont = { name: "NotoSansJP", data: fontBase64 };
    }
  };

  return (
    <IgrGridToolbarExporter
      exportCSV={false}
      exportExcel={false}
      exportPDF={true}
      filename="employees"
      onExportStarted={handleExportStarted}
    />
  );
};

export const App = () => {
  return (
    <div style={{ maxWidth: 900, padding: 24, margin: "auto", display: "flex", flexDirection: "column", gap: 24 }}>
      <IgrGrid data={employees} primaryKey="id" autoGenerate={false} width="100%" height="420px">
        <IgrGridToolbar>
          <IgrGridToolbarActions>
            {/* フォントを読み込み終わるまで、エクスポート機能は表示しない */}
            <Suspense fallback={null}>
              <PdfExporter />
            </Suspense>
          </IgrGridToolbarActions>
        </IgrGridToolbar>
        <IgrColumn field="id" header="ID" dataType="number" hidden={true} />
        <IgrColumn field="name" header="氏名" sortable={true} resizable={true} />
        <IgrColumn field="department" header="部署" sortable={true} />
        <IgrColumn field="position" header="役職" sortable={true} />
        <IgrColumn field="salary" header="給与" dataType="currency" sortable={true} />
        <IgrColumn field="hireDate" header="入社日" dataType="date" sortable={true} />
      </IgrGrid>
    </div>
  );
};

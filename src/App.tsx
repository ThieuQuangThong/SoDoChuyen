import { useState } from "react";
import { ProductionLineUnit } from "./components/ProductionLineUnit";
import data from "./assets/bangchuyen.json";
import { Save, FilePlus, X, CirclePlus } from 'lucide-react';

interface ChiTiet {
  stt: string;
  noiDung: string;
  diem: number;
  heSo: number;
  tyLe: number;
}

interface ProductionData {
  id: string;
  tenHocSinh: string;
  maHocSinh: string;
  lop?: string | null;
  tongDiem: number | null;
  tongHeSo: number | null;
  diemTrungBinh: number | null;
  tenMay?: string;
  chiTiet: ChiTiet[];
}

interface WalkwayItem {
  type: 'walkway';
  id: string;
}

interface PairItem {
  type: 'pair';
  id: string;
  data: ProductionData[];
}

type LayoutItem = PairItem | WalkwayItem;

const chunkArray = <T,>(array: T[], size: number): T[][] => {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
};

const initializeLayout = (): PairItem[] => {
  const sortedData = [...(data as ProductionData[])].sort((a, b) => {
    return parseInt(a.id) - parseInt(b.id);
  });

  const pairs = chunkArray(sortedData, 2);

  return pairs.map((pair, index) => ({
    type: 'pair',
    id: `pair-${index}`,
    data: pair
  }));
};

function App() {
  const [layout, setLayout] = useState<LayoutItem[]>(() => initializeLayout());

  const addWalkway = (index: number) => {
    const walkwayId = `walkway-${Date.now()}`;
    const walkway: WalkwayItem = { type: 'walkway', id: walkwayId };

    setLayout(prev => [
      ...prev.slice(0, index),
      walkway,
      ...prev.slice(index)
    ]);
  };

  const removeWalkway = (walkwayId: string) => {
    setLayout(prev => prev.filter(item =>
      item.type !== 'walkway' || item.id !== walkwayId
    ));
  };

  const toggleWalkway = (index: number) => {
    const nextItem = layout[index + 1];

    if (nextItem && nextItem.type === 'walkway') {
      removeWalkway(nextItem.id);
    } else {
      addWalkway(index + 1);
    }
  };

  const addProductionLineUnit = () => {
    setLayout(prev => {
      const allData = prev
        .filter((item): item is PairItem => item.type === 'pair')
        .flatMap(pair => pair.data);

      const maxId = allData.reduce((max, item) => {
        const currentId = parseInt(item.id, 10);
        return currentId > max ? currentId : max;
      }, 0);

      const newId1 = maxId + 1;
      const newId2 = maxId + 2;

      const newProductionData1: ProductionData = {
        id: newId1.toString(),
        tenHocSinh: "Chọn nhân viên",
        maHocSinh: "",
        lop: "",
        tongDiem: null,
        tongHeSo: null,
        diemTrungBinh: null,
        chiTiet: [
          
        ],
      };

      const newProductionData2: ProductionData = {
        id: newId2.toString(),
        tenHocSinh: "Chọn nhân viên",
        maHocSinh: "",
        lop: "",
        tongDiem: null,
        tongHeSo: null,
        diemTrungBinh: null,
        chiTiet: [
          
        ],
      };

      const newPair: PairItem = {
        type: 'pair',
        id: `pair-${Date.now()}`,
        data: [newProductionData1, newProductionData2],
      };

      return [...prev, newPair];
    });
  };

  const deleteProductionLineUnit = (pairId: string) => {
    setLayout(prev => prev.filter(item => item.id !== pairId));
  };

  const saveLayout = () => {
    const jsonData = JSON.stringify(layout, null, 2);
    const blob = new Blob([jsonData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'bangchuyen.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const saveNewVersion = () => {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const jsonData = JSON.stringify(layout, null, 2);
    const blob = new Blob([jsonData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `bangchuyen_${timestamp}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleClose = () => {
    if (window.confirm('Bạn có chắc muốn đóng và reset về trạng thái ban đầu?')) {
      setLayout(initializeLayout());
    }
  };

  return (
    <div className="bg-gray-100 text-gray-800 min-h-screen p-8">
      {/* Header with Action Buttons */}
      <header className="mb-8">
        <div className="flex items-center justify-between">
          {/* Title */}
          <h1 className="text-4xl font-bold text-gray-900">Sơ đồ thiết kế chuyền</h1>
          
          {/* Action Buttons Group */}
          <div className="flex gap-2">
            <button
              onClick={addProductionLineUnit}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded shadow-md flex items-center gap-2 transition-colors"
              title="Thêm vị trí"
            >
              <CirclePlus size={18} />
              Thêm vị trí
            </button>
            
            <button
              onClick={saveLayout}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded shadow-md flex items-center gap-2 transition-colors"
              title="Lưu đè"
            >
              <Save size={18} />
              Lưu đè
            </button>
            
            <button
              onClick={saveNewVersion}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded shadow-md flex items-center gap-2 transition-colors"
              title="Lưu phiên bản mới"
            >
              <FilePlus size={18} />
              Lưu phiên bản mới
            </button>
            
            <button
              onClick={handleClose}
              className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded shadow-md flex items-center gap-2 transition-colors"
              title="Đóng"
            >
              <X size={18} />
              Đóng
            </button>
          </div>
        </div>
      </header>

      <main className="flex justify-center">
        <div className="w-full flex flex-col">
          <div className="flex flex-col-reverse">
            {layout.map((item, index) => {
              return (
                <div key={item.id} className="relative group">
                  {item.type == 'walkway' ? (
                    <div className="h-8 bg-yellow-300 flex items-center justify-center relative">
                    </div>
                  ) : (
                    <ProductionLineUnit
                      data={item.data}
                      onAddWalkway={() => toggleWalkway(index)}
                      onDelete={() => deleteProductionLineUnit(item.id)}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

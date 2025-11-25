import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "./ui/button";
import { BetweenHorizontalStart, Box, Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from 'react';
import horizontalResizeOption from '@/assets/horizontal-resize-option.png';

interface ChiTiet {
  stt: string;
  noiDung: string;
  diem: number;
  heSo: number;
  tyLe: number;
}

interface NhanVien {
  id: string;
  tenHocSinh: string;
  maHocSinh: string;
  lop?: string | null;
}

interface ProductionLineUnitProps {
  data: {
    id: string;
    tenHocSinh: string;
    maHocSinh: string;
    lop?: string | null;
    tongDiem: number | null;
    tongHeSo: number | null;
    diemTrungBinh: number | null;
    tenMay?: string;
    chiTiet: ChiTiet[];
  }[];
  isAddingWalkway?: boolean;
  onAddWalkway?: () => void;
  onSupplySemiFinished?: () => void;
  onExitLine?: () => void;
  onDelete?: () => void;
  onSelectEmployee?: (viTri: 0 | 1, employee: NhanVien) => void;
  availableEmployees?: NhanVien[]; // Danh sách nhân viên có sẵn
}

// Component con để chọn nhân viên
function EmployeeSelector({
  currentEmployee,
  availableEmployees = [],
  onSelect,
  position
}: {
  currentEmployee?: { tenHocSinh: string; maHocSinh: string; };
  availableEmployees: NhanVien[];
  onSelect: (employee: NhanVien) => void;
  position: string;
}) {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEmployees = availableEmployees.filter(emp =>
    emp.tenHocSinh.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.maHocSinh.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectEmployee = (employee: NhanVien) => {
    onSelect(employee);
    setOpen(false);
    setSearchTerm('');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          className="hover:bg-red-200 px-2 py-1 rounded transition-colors flex items-center gap-1 text-center"
          title="Chọn nhân viên"
        >
          <span>{currentEmployee?.tenHocSinh || 'Chọn nhân viên'} {(currentEmployee?.maHocSinh) || '...'}</span>
          {/* <UserPlus size={14} className="text-blue-600" /> */}
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Chọn Nhân Viên - {position}</DialogTitle>
          <DialogDescription>
            Tìm kiếm và chọn nhân viên cho công đoạn này
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="search">Tìm kiếm</Label>
            <Input
              id="search"
              placeholder="Nhập tên hoặc mã nhân viên..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              autoComplete="off"
            />
          </div>
          <div className="border rounded-md max-h-[400px] overflow-y-auto">
            {filteredEmployees.length > 0 ? (
              <div className="divide-y">
                {filteredEmployees.map((employee) => (
                  <button
                    key={employee.id}
                    onClick={() => handleSelectEmployee(employee)}
                    className="w-full px-4 py-3 text-left hover:bg-gray-100 transition-colors flex justify-between items-center"
                  >
                    <div>
                      <div className="font-medium">{employee.tenHocSinh}</div>
                      <div className="text-sm text-gray-500">Mã: {employee.maHocSinh}</div>
                      {employee.lop && (
                        <div className="text-xs text-gray-400">Lớp: {employee.lop}</div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="px-4 py-8 text-center text-gray-500">
                Không tìm thấy nhân viên
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function ProductionLineUnit({
  data: workerStation,
  isAddingWalkway = false,
  onAddWalkway,
  onSupplySemiFinished,
  onExitLine,
  onDelete,
  onSelectEmployee,
  availableEmployees = [],
}: ProductionLineUnitProps) {

  const handleSelectEmployee = (viTri: 0 | 1, employee: NhanVien) => {
    if (onSelectEmployee) {
      onSelectEmployee(viTri, employee);
    }
  };
  const [hasWalkway, setHasWalkway] = useState(false);
  const [hasSupplySemiFinishedLeft, setHasSupplySemiFinishedLeft] = useState(false);
  const [hasSupplySemiFinishedRight, setHasSupplySemiFinishedRight] = useState(false);

  const [hasExitLineLeft, setHasExitLineLeft] = useState(false);
  const [hasExitLineRight, setHasExitLineRight] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);

  const handleToggleWalkway = () => {
    setHasWalkway(!hasWalkway);
    if (onAddWalkway) {
      onAddWalkway();
    }
  };

  const handleToggleSupplySemiFinishedLeft = () => {
    setHasSupplySemiFinishedLeft(!hasSupplySemiFinishedLeft);
    if (onSupplySemiFinished) {
      onSupplySemiFinished();
    }
  };

  const handleToggleSupplySemiFinishedRight = () => {
    setHasSupplySemiFinishedRight(!hasSupplySemiFinishedRight);
    if (onSupplySemiFinished) {
      onSupplySemiFinished();
    }
  };

  const handleToggleExitLineLeft = () => {
    setHasExitLineLeft(!hasExitLineLeft);
    if (onExitLine) {
      onExitLine();
    }
  };
  const handleToggleExitLineRight = () => {
    setHasExitLineRight(!hasExitLineRight);
    if (onExitLine) {
      onExitLine();
    }
  };

  const handleToggleDelete = () => {
    setIsDeleted(!isDeleted);
    if (onDelete) {
      onDelete();
    }
  };

  return (
    <div className="relative ">
      <div className="flex">
        <div className="w-2/4 flex flex-col">
          <Card className="rounded-none shadow-none border-none relative">
            {/* Action Buttons - Vertical Stack */}
            <div className="absolute top-1 -left-7 z-20 flex flex-col">
              <button
                onClick={handleToggleWalkway}
                className={`bg-blue-500 hover:bg-blue-600 text-white px-1 py-1 text-xs font-medium transition-colors border-b border-blue-600 ${hasWalkway ? '' : 'opacity-20'}`}
                title="Thêm lối đi ở vị trí này"
              >
                <BetweenHorizontalStart size={20} />
              </button>
              <button
                onClick={handleToggleSupplySemiFinishedRight}
                className={`bg-green-500 hover:bg-green-600 text-white px-1 py-1 text-xs font-medium transition-colors border-b border-green-600 ${hasSupplySemiFinishedRight ? '' : 'opacity-20'}`}
                title="Cấp bán thành phẩm ở vị trí này"
              >
                <img src={horizontalResizeOption} alt="Resize option" className="w-6 h-6 col" />
              </button>

              <button
                onClick={handleToggleExitLineLeft}
                className={`bg-yellow-500 hover:bg-yellow-600 text-white px-1 py-1 text-xs font-medium transition-colors border-b border-yellow-600 ${hasExitLineLeft ? '' : 'opacity-20'}`}
                title="Ra chuyền ở vị trí này"
              >
                <Box size={20} />
              </button>

              <button
                onClick={handleToggleDelete}
                className={`bg-red-500 hover:bg-red-600 text-white px-1 py-1 text-xs font-medium transition-colors ${isDeleted ? '' : 'opacity-20'}`}
                title="Xoá vị trí này"
              >
                <Trash2 size={20} />
              </button>
            </div>

            <CardContent className="rounded-none p-1">
              {/* Job Data Table Content */}
              <div className="flex flex-col lg:flex-row gap-1">
                {/* Table Section */}
                <div className="flex-1 overflow-hidden border border-gray-200">
                  <div className="overflow-x-auto">
                    {workerStation.at(0) && (
                      <table className="w-full text-xs">
                        <thead>
                          <tr className="border-b border-gray-700 bg-red-100">
                            <th className="px-3 py-3 w-16 text-center text-xs font-semibold uppercase tracking-wider text-black">
                              {workerStation[0].id}
                            </th>
                            <th className="px-3 py-3 text-center text-xs font-semibold uppercase tracking-wider text-black flex justify-center items-center">
                              <EmployeeSelector
                                currentEmployee={workerStation[0]}
                                availableEmployees={availableEmployees}
                                onSelect={(employee) => handleSelectEmployee(0, employee)}
                                position="Thành phẩm"
                              />
                            </th>
                            <th className="px-3 py-3 w-16 text-center text-xs font-semibold uppercase tracking-wider text-black">
                              {workerStation[0].tongDiem}
                            </th>
                            <th className="px-3 py-3 w-16 text-center text-xs font-semibold uppercase tracking-wider text-black">
                              {/* {workerStation[0].tongHeSo ?? 0} */}
                            </th>
                            <th className="px-3 py-3 w-16 text-center text-xs font-semibold uppercase tracking-wider text-black">
                              {workerStation[0].diemTrungBinh}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                          {workerStation[0]?.chiTiet.length > 0 ? (
                            workerStation[0].chiTiet.map((congDoan, index) => {
                              return (
                                <tr
                                  key={index}
                                  className={`transition-colors`}
                                >
                                  <td className="whitespace-nowrap w-14 px-1 py-3 border font-medium text-black text-center">
                                    {congDoan.stt}
                                  </td>
                                  <td className="px-1 py-3 border text-black">
                                    {congDoan.noiDung}
                                  </td>
                                  <td className="whitespace-nowrap w-2 px-1 py-3 border text-black text-center">
                                    {congDoan.diem}
                                  </td>
                                  <td className="whitespace-nowrap w-2 px-1 py-3 border text-blue-600 text-center">
                                    {congDoan.heSo}
                                  </td>
                                  <td className="whitespace-nowrap w-2 px-1 py-3 border font-medium text-red-600 text-center">
                                    {congDoan.tyLe}
                                  </td>
                                </tr>
                              );
                            })
                          ) : (
                            <>
                              <tr>
                                <td colSpan={5} className="px-1 py-3 border">&nbsp;</td>
                              </tr>
                              <tr>
                                <td colSpan={5} className="px-1 py-3 border">&nbsp;</td>
                              </tr>
                            </>
                          )}
                        </tbody>
                      </table>
                    )}
                  </div>
                </div>

                {/* Status Badge */}
                <div className="flex lg:flex-none">
                  <div className="flex h-auto w-full items-center justify-center border-1 border-red-500 p-4 lg:w-20">
                    <span className="rotate-270 text-sm font-semibold uppercase tracking-wide text whitespace-nowrap">
                      TP
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="w-24 flex items-center justify-center">
          <div className="w-full h-full bg-yellow-300 flex items-center justify-center">
          </div>
        </div>

        <div className="w-2/4 flex flex-col">
          <Card className="rounded-none shadow-none border-none relative">
            <CardContent className="space-y-4 rounded-none p-1">
              {/* Job Data Table Content */}
              <div className="flex flex-col lg:flex-row gap-2">
                {/* Table Section */}
                <div className="flex lg:flex-none">
                  <div className="flex h-auto w-full items-center justify-center border border-red-500 p-4 lg:w-20">
                    <span className="rotate-270 text-sm font-semibold uppercase tracking-wide text whitespace-nowrap">
                      MAY
                    </span>
                  </div>
                </div>

                <div className="flex-1 overflow-hidden border border-gray-200">
                  <div className="overflow-x-auto">
                    {workerStation.at(1) && (
                      <table className="w-full text-xs">
                        <thead>
                          <tr className="border-b border-gray-700 bg-red-100">
                            <th className="px-3 py-3 w-16 text-center text-xs font-semibold uppercase tracking-wider text-black">
                              {workerStation[1].id}
                            </th>
                            <th className="px-3 py-3 text-center text-xs font-semibold uppercase tracking-wider text-black flex justify-center items-center">
                              <EmployeeSelector
                                currentEmployee={workerStation[1]}
                                availableEmployees={availableEmployees}
                                onSelect={(employee) => handleSelectEmployee(1, employee)}
                                position="May"
                              />
                            </th>
                            <th className="px-3 py-3 w-16 text-center text-xs font-semibold uppercase tracking-wider text-black">
                              {workerStation[1].tongDiem}
                            </th>
                            <th className="px-3 py-3 w-16 text-center text-xs font-semibold uppercase tracking-wider text-black">
                              {/* {workerStation[1].tongHeSo ?? 0} */}
                            </th>
                            <th className="px-3 py-3 w-16 text-center text-xs font-semibold uppercase tracking-wider text-black">
                              {workerStation[1].diemTrungBinh}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                          {workerStation[1]?.chiTiet.length > 0 ? (
                            workerStation[1].chiTiet.map((congDoan, index) => {
                              return (
                                <tr
                                  key={index}
                                  className={`transition-colors`}
                                >
                                  <td className="whitespace-nowrap px-1 py-3 border font-medium text-black text-center">
                                    {congDoan.stt}
                                  </td>
                                  <td className="px-1 py-3 border text-black">
                                    {congDoan.noiDung}
                                  </td>
                                  <td className="whitespace-nowrap px-1 py-3 border text-black text-center">
                                    {congDoan.diem}
                                  </td>
                                  <td className="whitespace-nowrap px-1 py-3 border text-blue-600 text-center">
                                    {congDoan.heSo}
                                  </td>
                                  <td className="whitespace-nowrap px-1 py-3 border font-medium text-red-600 text-center">
                                    {congDoan.tyLe}
                                  </td>
                                </tr>
                              );
                            })
                          ) : (
                            <>
                              <tr>
                                <td colSpan={5} className="px-1 py-3 border">&nbsp;</td>
                              </tr>
                              <tr>
                                <td colSpan={5} className="px-1 py-3 border">&nbsp;</td>
                              </tr>
                            </>
                          )}
                        </tbody>
                      </table>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>

            <div className="absolute top-1 -right-7 z-20 flex flex-col">
              <button
                onClick={handleToggleSupplySemiFinishedRight}
                className={`bg-green-500 hover:bg-green-600 text-white px-1 py-1 text-xs font-medium transition-colors border-b border-green-600 ${hasSupplySemiFinishedRight ? '' : 'opacity-20'}`}
                title="Cấp bán thành phẩm ở vị trí này"
              >
                <img src={horizontalResizeOption} alt="Resize option" className="w-6 h-6 col" />
              </button>

              <button
                onClick={handleToggleExitLineRight}
                className={`bg-yellow-500 hover:bg-yellow-600 text-white px-1 py-1 text-xs font-medium transition-colors border-b border-yellow-600 ${hasExitLineRight ? '' : 'opacity-20'}`}
                title="Ra chuyền ở vị trí này"
              >
                <Box size={20} />
              </button>
            </div>
          </Card>
        </div>
      </div>

      {isAddingWalkway && onAddWalkway && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
          <Button onClick={onAddWalkway} className="rounded-full w-8 h-8 p-0">
            +
          </Button>
        </div>
      )}
    </div>
  );
}

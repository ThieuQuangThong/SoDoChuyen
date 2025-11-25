import { useState } from 'react';
import { Card, CardContent} from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Trash2, Wrench, Briefcase, Code, PenTool, Terminal } from 'lucide-react';

// Mock Data
const employees = [
    {
        id: '1',
        name: 'Alice Johnson',
        role: 'Frontend Developer',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
        tool: {
            name: 'VS Code',
            icon: <Code className="h-10 w-10 text-blue-500" />,
            description: 'Visual Studio Code is a code editor redefined and optimized for building and debugging modern web and cloud applications.',
            usage: 'Daily Driver'
        }
    },
    {
        id: '2',
        name: 'Bob Smith',
        role: 'UI/UX Designer',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
        tool: {
            name: 'Figma',
            icon: <PenTool className="h-10 w-10 text-purple-500" />,
            description: 'Figma is the leading collaborative design tool for building meaningful products.',
            usage: 'Design System'
        }
    },
    {
        id: '3',
        name: 'Charlie Brown',
        role: 'DevOps Engineer',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie',
        tool: {
            name: 'Terminal',
            icon: <Terminal className="h-10 w-10 text-green-500" />,
            description: 'The terminal is an interface in which you can type and execute text based commands.',
            usage: 'Deployment'
        }
    }
];

interface Task {
    id: string;
    text: string;
    completed: boolean;
}

export function TaskAssignment() {
    const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>(employees[0].id);
    const [tasks, setTasks] = useState<Record<string, Task[]>>({
        '1': [
            { id: 't1', text: 'Fix navigation bug', completed: false },
            { id: 't2', text: 'Update hero section', completed: true }
        ],
        '2': [],
        '3': []
    });
    const [newTask, setNewTask] = useState('');

    const selectedEmployee = employees.find(e => e.id === selectedEmployeeId) || employees[0];
    const currentTasks = tasks[selectedEmployeeId] || [];

    const handleAddTask = () => {
        if (!newTask.trim()) return;
        const task: Task = {
            id: Date.now().toString(),
            text: newTask,
            completed: false
        };
        setTasks(prev => ({
            ...prev,
            [selectedEmployeeId]: [...(prev[selectedEmployeeId] || []), task]
        }));
        setNewTask('');
    };

    const toggleTask = (taskId: string) => {
        setTasks(prev => ({
            ...prev,
            [selectedEmployeeId]: prev[selectedEmployeeId].map(t =>
                t.id === taskId ? { ...t, completed: !t.completed } : t
            )
        }));
    };

    const deleteTask = (taskId: string) => {
        setTasks(prev => ({
            ...prev,
            [selectedEmployeeId]: prev[selectedEmployeeId].filter(t => t.id !== taskId)
        }));
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
            <Card className="w-full max-w-4xl shadow-xl overflow-hidden border-0 ring-1 ring-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 h-[600px]">

                    {/* Left Column: Task Management */}
                    <div className="p-6 flex flex-col h-full bg-white">
                        <div className="mb-6">
                            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                                <Briefcase className="h-6 w-6 text-indigo-600" />
                                Task Assignment
                            </h2>
                            <p className="text-sm text-gray-500 mt-1">Manage tasks for your team members.</p>
                        </div>

                        <div className="space-y-4 flex-1 flex flex-col">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Select Employee</label>
                                <Select value={selectedEmployeeId} onValueChange={setSelectedEmployeeId}>
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select an employee" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {employees.map(emp => (
                                            <SelectItem key={emp.id} value={emp.id}>
                                                <div className="flex items-center gap-2">
                                                    <Avatar className="h-6 w-6">
                                                        <AvatarImage src={emp.avatar} />
                                                        <AvatarFallback>{emp.name[0]}</AvatarFallback>
                                                    </Avatar>
                                                    {emp.name}
                                                </div>
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="flex gap-2">
                                <Input
                                    placeholder="Add a new task..."
                                    value={newTask}
                                    onChange={(e) => setNewTask(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
                                    className="flex-1"
                                />
                                <Button onClick={handleAddTask} size="icon" className="bg-indigo-600 hover:bg-indigo-700">
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </div>

                            <div className="flex-1 overflow-hidden mt-4 border rounded-md bg-gray-50/50">
                                <ScrollArea className="h-full p-4">
                                    {currentTasks.length === 0 ? (
                                        <div className="flex flex-col items-center justify-center h-40 text-gray-400">
                                            <p>No tasks assigned yet.</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-3">
                                            {currentTasks.map(task => (
                                                <div key={task.id} className="flex items-center justify-between group bg-white p-3 rounded-lg border shadow-sm hover:shadow-md transition-all">
                                                    <div className="flex items-center gap-3">
                                                        <Checkbox
                                                            checked={task.completed}
                                                            onCheckedChange={() => toggleTask(task.id)}
                                                            id={`task-${task.id}`}
                                                        />
                                                        <label
                                                            htmlFor={`task-${task.id}`}
                                                            className={`text-sm font-medium cursor-pointer ${task.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}
                                                        >
                                                            {task.text}
                                                        </label>
                                                    </div>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                                        onClick={() => deleteTask(task.id)}
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </ScrollArea>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Employee & Tool Details */}
                    <div className="bg-slate-50 p-6 flex flex-col h-full border-l border-gray-100">
                        <div className="mb-6">
                            <h3 className="text-lg font-semibold text-gray-800">Employee Profile</h3>
                        </div>

                        <div className="flex flex-col items-center text-center mb-8">
                            <div className="relative">
                                <Avatar className="h-24 w-24 border-4 border-white shadow-lg mb-4">
                                    <AvatarImage src={selectedEmployee.avatar} />
                                    <AvatarFallback className="text-2xl">{selectedEmployee.name[0]}</AvatarFallback>
                                </Avatar>
                                <Badge className="absolute bottom-4 right-0 bg-green-500 hover:bg-green-600 border-2 border-white">Active</Badge>
                            </div>
                            <h2 className="text-xl font-bold text-gray-900">{selectedEmployee.name}</h2>
                            <p className="text-sm text-indigo-600 font-medium bg-indigo-50 px-3 py-1 rounded-full mt-2">
                                {selectedEmployee.role}
                            </p>
                        </div>

                        <Separator className="my-4" />

                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-4">
                                <Wrench className="h-5 w-5 text-gray-500" />
                                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Primary Tool</h3>
                            </div>

                            <Card className="bg-white border-indigo-100 shadow-sm hover:shadow-md transition-shadow">
                                <CardContent className="p-5">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="p-3 bg-gray-50 rounded-xl">
                                            {selectedEmployee.tool.icon}
                                        </div>
                                        <Badge variant="outline" className="text-xs font-normal text-gray-500">
                                            {selectedEmployee.tool.usage}
                                        </Badge>
                                    </div>
                                    <h4 className="text-lg font-bold text-gray-900 mb-2">{selectedEmployee.tool.name}</h4>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        {selectedEmployee.tool.description}
                                    </p>
                                </CardContent>
                            </Card>
                        </div>

                        <div className="mt-auto pt-6 text-center">
                            <p className="text-xs text-gray-400">
                                Employee ID: {selectedEmployee.id} • Last active: Just now
                            </p>
                        </div>
                    </div>

                </div>
            </Card>
        </div>
    );
}

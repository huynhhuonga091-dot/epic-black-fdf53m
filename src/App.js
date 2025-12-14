import React, { useState, useEffect, useRef } from "react";
import {
  FileText,
  Briefcase,
  CheckCircle,
  AlertTriangle,
  MessageSquare,
  Send,
  BarChart2,
  User,
  ArrowRight,
  RefreshCw,
  Star,
  Target,
  Award,
  ChevronRight,
  Upload,
  X,
  Image as ImageIcon,
  Lightbulb,
  Clock,
  Smile,
  Mail,
} from "lucide-react";

// --- Mock Data & Simulation Logic ---

const MOCK_INTERVIEW_QUESTIONS = [
  "Hãy giới thiệu ngắn gọn về bản thân và kinh nghiệm làm việc của bạn.",
  "Tại sao bạn lại nghĩ mình phù hợp với vị trí này dựa trên những gì đã viết trong CV?",
  "Hãy kể về một thử thách lớn nhất bạn từng gặp phải trong công việc và cách bạn vượt qua nó.",
  "Điểm mạnh lớn nhất của bạn là gì và nó sẽ đóng góp gì cho công ty chúng tôi?",
  "Bạn có câu hỏi nào cho chúng tôi không?",
];

// --- Components ---

const Button = ({
  children,
  onClick,
  variant = "primary",
  className = "",
  disabled = false,
}) => {
  const baseStyle =
    "px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2";
  const variants = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/30",
    secondary: "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50",
    outline: "border-2 border-blue-600 text-blue-600 hover:bg-blue-50",
    ghost: "text-gray-600 hover:bg-gray-100",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      } ${className}`}
    >
      {children}
    </button>
  );
};

const Card = ({ children, className = "" }) => (
  <div
    className={`bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden ${className}`}
  >
    {children}
  </div>
);

const ProgressBar = ({ value, color = "bg-blue-600" }) => (
  <div className="w-full bg-gray-200 rounded-full h-2.5">
    <div
      className={`${color} h-2.5 rounded-full transition-all duration-1000`}
      style={{ width: `${value}%` }}
    ></div>
  </div>
);

// --- Main Application ---

export default function App() {
  const [activeTab, setActiveTab] = useState("input"); // input, analyze, match, interview, tips
  const [cvText, setCvText] = useState("");
  const [jdText, setJdText] = useState("");

  // File Upload State
  const [cvFile, setCvFile] = useState(null);
  const [jdFile, setJdFile] = useState(null);
  const [cvPreview, setCvPreview] = useState(null); // For image preview
  const [jdPreview, setJdPreview] = useState(null); // For image preview

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const cvFileInputRef = useRef(null);
  const jdFileInputRef = useRef(null);

  // Analysis State
  const [analysisResult, setAnalysisResult] = useState(null);
  const [matchResult, setMatchResult] = useState(null);

  // Interview State
  const [messages, setMessages] = useState([]);
  const [currentInput, setCurrentInput] = useState("");
  const [interviewStarted, setInterviewStarted] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // --- Simulation Functions ---

  const handleFileUpload = (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    if (type === "cv") {
      setCvFile(file);
      // Create preview if it's an image
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setCvPreview(reader.result);
        };
        reader.readAsDataURL(file);
      } else {
        setCvPreview(null);
      }
    } else {
      setJdFile(file);
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setJdPreview(reader.result);
        };
        reader.readAsDataURL(file);
      } else {
        setJdPreview(null);
      }
    }
  };

  const clearFile = (type) => {
    if (type === "cv") {
      setCvFile(null);
      setCvPreview(null);
      if (cvFileInputRef.current) cvFileInputRef.current.value = "";
    } else {
      setJdFile(null);
      setJdPreview(null);
      if (jdFileInputRef.current) jdFileInputRef.current.value = "";
    }
  };

  const handleAnalyze = () => {
    // Check if either text is entered OR a file is uploaded
    const hasCvContent = cvText.length >= 50 || cvFile;

    if (!hasCvContent) {
      alert(
        "Vui lòng nhập nội dung CV (tối thiểu 50 ký tự) hoặc tải lên file CV để phân tích."
      );
      return;
    }

    setIsAnalyzing(true);

    // Simulate AI processing delay
    setTimeout(() => {
      // Mock Analysis Logic - If file is present, simulate extracted text content for scoring
      const contentToAnalyze = cvFile
        ? "Mô phỏng nội dung trích xuất từ file: kinh nghiệm quản lý, đạt doanh số 150%, email: candidate@test.com, kỹ năng: React, Node.js"
        : cvText;

      const hasNumbers = /\d+/.test(contentToAnalyze);
      const hasEmail = /@/.test(contentToAnalyze);
      const hasActionVerbs =
        /đạt được|phát triển|tối ưu|xây dựng|quản lý/i.test(contentToAnalyze);

      const score =
        Math.floor(Math.random() * 20) +
        60 +
        (hasNumbers ? 10 : 0) +
        (hasActionVerbs ? 10 : 0);

      setAnalysisResult({
        score: score,
        strengths: [
          hasActionVerbs
            ? "Sử dụng tốt các động từ chỉ hành động."
            : "Cấu trúc CV rõ ràng, dễ đọc.",
          hasEmail
            ? "Thông tin liên hệ đầy đủ."
            : "Có liệt kê các kỹ năng cơ bản.",
          "Trình bày kinh nghiệm theo trình tự thời gian hợp lý.",
        ],
        weaknesses: [
          !hasNumbers
            ? "Thiếu các con số định lượng (KPIs, % tăng trưởng)."
            : "Một số câu văn còn khá dài dòng.",
          "Chưa làm nổi bật đủ các từ khóa chuyên ngành (SEO keywords).",
          "Phần mục tiêu nghề nghiệp còn hơi chung chung.",
        ],
        suggestions: [
          "Hãy áp dụng mô hình STAR (Situation, Task, Action, Result) cho phần kinh nghiệm.",
          !hasNumbers
            ? "Thêm các con số cụ thể. Ví dụ: 'Tăng doanh thu 20%' thay vì 'Tăng doanh thu'."
            : "Kiểm tra lại lỗi chính tả và ngữ pháp.",
          "Tùy chỉnh CV này cho từng vị trí ứng tuyển thay vì dùng chung 1 bản.",
          "Đưa các chứng chỉ hoặc kỹ năng quan trọng lên phần đầu.",
        ],
      });

      // Mock JD Match Logic
      if (jdText || jdFile) {
        const matchScore = Math.floor(Math.random() * 30) + 50;
        setMatchResult({
          score: matchScore,
          missingSkills: [
            "Kỹ năng quản lý thời gian",
            "Tiếng Anh giao tiếp",
            "Agile/Scrum",
            "Phân tích dữ liệu",
          ],
          advice:
            "JD yêu cầu cao về khả năng làm việc nhóm và chịu áp lực. Hãy bổ sung các ví dụ chứng minh điều này vào CV của bạn.",
        });
      }

      setIsAnalyzing(false);
      setActiveTab("analyze");
    }, 2000);
  };

  const startInterview = () => {
    setInterviewStarted(true);
    setMessages([
      {
        sender: "bot",
        text: `Chào bạn! Tôi là trợ lý ảo tuyển dụng. Tôi đã đọc qua CV và JD của bạn. Chúng ta hãy bắt đầu buổi phỏng vấn thử nhé. \n\n${MOCK_INTERVIEW_QUESTIONS[0]}`,
      },
    ]);
  };

  const handleSendMessage = () => {
    if (!currentInput.trim()) return;

    const newMessages = [...messages, { sender: "user", text: currentInput }];
    setMessages(newMessages);
    setCurrentInput("");

    // Simulate Bot Response
    setTimeout(() => {
      const nextQuestionIndex = Math.floor(newMessages.length / 2);
      let botResponse = "";

      if (nextQuestionIndex < MOCK_INTERVIEW_QUESTIONS.length) {
        // Feedback on previous answer (Simple Logic)
        const isShortAnswer = currentInput.length < 50;
        const feedback = isShortAnswer
          ? "Câu trả lời của bạn hơi ngắn. Hãy cố gắng mở rộng thêm chi tiết và ví dụ cụ thể nhé. "
          : "Cảm ơn bạn, câu trả lời khá chi tiết. ";

        botResponse = `${feedback}\n\nCâu hỏi tiếp theo: ${MOCK_INTERVIEW_QUESTIONS[nextQuestionIndex]}`;
      } else {
        botResponse =
          "Cảm ơn bạn đã hoàn thành buổi phỏng vấn thử! Bạn đã trả lời rất tốt. Hãy xem lại các câu trả lời và tinh chỉnh nó ngắn gọn, súc tích hơn cho buổi phỏng vấn thật nhé.";
      }

      setMessages((prev) => [...prev, { sender: "bot", text: botResponse }]);
    }, 1500);
  };

  // --- Render Functions ---

  const renderSidebar = () => (
    <div className="w-full md:w-64 bg-white border-r border-gray-200 p-4 flex flex-col gap-2 h-auto md:h-screen sticky top-0">
      <div className="flex items-center gap-2 mb-8 px-2 mt-2">
        <div className="bg-blue-600 p-2 rounded-lg">
          <FileText className="text-white w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-gray-800">CV Coach Pro</h1>
      </div>

      <nav className="flex flex-col gap-1">
        <button
          onClick={() => setActiveTab("input")}
          className={`p-3 rounded-lg text-left flex items-center gap-3 transition-colors ${
            activeTab === "input"
              ? "bg-blue-50 text-blue-700 font-medium"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          <User size={18} />
          <span>Nhập Thông Tin</span>
        </button>
        <button
          onClick={() => {
            if (analysisResult) setActiveTab("analyze");
          }}
          disabled={!analysisResult}
          className={`p-3 rounded-lg text-left flex items-center gap-3 transition-colors ${
            activeTab === "analyze"
              ? "bg-blue-50 text-blue-700 font-medium"
              : "text-gray-600 hover:bg-gray-50"
          } ${!analysisResult ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          <BarChart2 size={18} />
          <span>Phân Tích CV</span>
        </button>
        <button
          onClick={() => {
            if (analysisResult && matchResult) setActiveTab("match");
          }}
          disabled={!matchResult}
          className={`p-3 rounded-lg text-left flex items-center gap-3 transition-colors ${
            activeTab === "match"
              ? "bg-blue-50 text-blue-700 font-medium"
              : "text-gray-600 hover:bg-gray-50"
          } ${!matchResult ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          <Target size={18} />
          <span>So Khớp JD</span>
        </button>
        <button
          onClick={() => setActiveTab("interview")}
          className={`p-3 rounded-lg text-left flex items-center gap-3 transition-colors ${
            activeTab === "interview"
              ? "bg-blue-50 text-blue-700 font-medium"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          <MessageSquare size={18} />
          <span>Luyện Phỏng Vấn</span>
        </button>
        <button
          onClick={() => setActiveTab("tips")}
          className={`p-3 rounded-lg text-left flex items-center gap-3 transition-colors ${
            activeTab === "tips"
              ? "bg-blue-50 text-blue-700 font-medium"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          <Lightbulb size={18} />
          <span>Cẩm nang PV</span>
        </button>
      </nav>

      <div className="mt-auto p-4 bg-blue-50 rounded-xl">
        <h3 className="text-sm font-semibold text-blue-800 mb-1">Mẹo nhanh</h3>
        <p className="text-xs text-blue-600">
          Luôn gửi CV dưới dạng PDF để đảm bảo định dạng không bị lỗi trên máy
          của nhà tuyển dụng.
        </p>
      </div>
    </div>
  );

  const renderInputSection = () => (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Bắt đầu hành trình nâng cấp hồ sơ
        </h2>
        <p className="text-gray-600">
          Dán nội dung hoặc tải lên file CV và JD để AI phân tích và đưa ra
          chiến lược tối ưu nhất.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* CV Input Card */}
        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-700 flex items-center gap-2">
              <User size={20} className="text-blue-500" /> CV của bạn
            </h3>
            <div className="flex gap-2">
              <input
                type="file"
                ref={cvFileInputRef}
                onChange={(e) => handleFileUpload(e, "cv")}
                className="hidden"
                accept=".pdf,.doc,.docx,.txt,image/*"
              />
              {!cvFile && (
                <button
                  onClick={() => cvFileInputRef.current.click()}
                  className="text-xs flex items-center gap-1 text-blue-600 bg-blue-50 hover:bg-blue-100 px-2 py-1.5 rounded transition-colors"
                >
                  <Upload size={14} /> Tải File/Ảnh
                </button>
              )}
              {cvFile && (
                <button
                  onClick={() => clearFile("cv")}
                  className="text-xs flex items-center gap-1 text-red-600 bg-red-50 hover:bg-red-100 px-2 py-1.5 rounded transition-colors"
                >
                  <X size={14} /> Xóa
                </button>
              )}
            </div>
          </div>

          {cvFile ? (
            <div className="w-full h-64 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center p-4 relative group">
              {cvPreview ? (
                <div className="relative w-full h-full flex items-center justify-center overflow-hidden rounded">
                  <img
                    src={cvPreview}
                    alt="CV Preview"
                    className="max-h-full max-w-full object-contain shadow-sm"
                  />
                </div>
              ) : (
                <>
                  <FileText size={48} className="text-blue-400 mb-3" />
                  <p className="font-medium text-gray-700 text-center break-all px-4">
                    {cvFile.name}
                  </p>
                  <p className="text-xs text-gray-500 mt-1 uppercase">
                    {cvFile.name.split(".").pop()} File
                  </p>
                </>
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all rounded-lg pointer-events-none" />
            </div>
          ) : (
            <textarea
              value={cvText}
              onChange={(e) => setCvText(e.target.value)}
              placeholder="Dán nội dung CV vào đây hoặc tải file lên..."
              className="w-full h-64 p-4 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm"
            />
          )}
        </Card>

        {/* JD Input Card */}
        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-700 flex items-center gap-2">
              <Briefcase size={20} className="text-purple-500" /> Mô tả công
              việc (JD)
            </h3>
            <div className="flex gap-2">
              <input
                type="file"
                ref={jdFileInputRef}
                onChange={(e) => handleFileUpload(e, "jd")}
                className="hidden"
                accept=".pdf,.doc,.docx,.txt,image/*"
              />
              {!jdFile && (
                <button
                  onClick={() => jdFileInputRef.current.click()}
                  className="text-xs flex items-center gap-1 text-purple-600 bg-purple-50 hover:bg-purple-100 px-2 py-1.5 rounded transition-colors"
                >
                  <Upload size={14} /> Tải File/Ảnh
                </button>
              )}
              {jdFile && (
                <button
                  onClick={() => clearFile("jd")}
                  className="text-xs flex items-center gap-1 text-red-600 bg-red-50 hover:bg-red-100 px-2 py-1.5 rounded transition-colors"
                >
                  <X size={14} /> Xóa
                </button>
              )}
            </div>
          </div>

          {jdFile ? (
            <div className="w-full h-64 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center p-4 relative group">
              {jdPreview ? (
                <div className="relative w-full h-full flex items-center justify-center overflow-hidden rounded">
                  <img
                    src={jdPreview}
                    alt="JD Preview"
                    className="max-h-full max-w-full object-contain shadow-sm"
                  />
                </div>
              ) : (
                <>
                  <Briefcase size={48} className="text-purple-400 mb-3" />
                  <p className="font-medium text-gray-700 text-center break-all px-4">
                    {jdFile.name}
                  </p>
                  <p className="text-xs text-gray-500 mt-1 uppercase">
                    {jdFile.name.split(".").pop()} File
                  </p>
                </>
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all rounded-lg pointer-events-none" />
            </div>
          ) : (
            <textarea
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder="Dán nội dung JD hoặc chụp ảnh JD tải lên..."
              className="w-full h-64 p-4 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none text-sm"
            />
          )}
        </Card>
      </div>

      <div className="flex justify-end pt-4">
        <Button
          onClick={handleAnalyze}
          disabled={isAnalyzing || (!cvText && !cvFile)}
          className="w-full md:w-auto text-lg px-8 py-3"
        >
          {isAnalyzing ? (
            <>
              <RefreshCw className="animate-spin" size={20} /> Đang phân tích...
            </>
          ) : (
            <>
              Phân Tích & Đánh Giá <ArrowRight size={20} />
            </>
          )}
        </Button>
      </div>
    </div>
  );

  const renderAnalysis = () => (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row gap-6 items-stretch">
        {/* Score Card */}
        <Card className="p-6 md:w-1/3 flex flex-col items-center justify-center bg-gradient-to-b from-blue-600 to-blue-800 text-white">
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full" viewBox="0 0 36 36">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="rgba(255, 255, 255, 0.2)"
                strokeWidth="2"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#fff"
                strokeWidth="2"
                strokeDasharray={`${analysisResult.score}, 100`}
                className="animate-progress"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-4xl font-bold">{analysisResult.score}</span>
              <span className="text-sm opacity-80">Điểm</span>
            </div>
          </div>
          <h3 className="mt-4 text-xl font-bold">Chất lượng CV</h3>
          <p className="text-center text-blue-100 text-sm mt-2">
            {analysisResult.score >= 80
              ? "CV của bạn rất ấn tượng!"
              : analysisResult.score >= 60
              ? "Khá tốt, nhưng cần cải thiện thêm."
              : "Cần sửa lại nhiều phần quan trọng."}
          </p>
        </Card>

        {/* Actionable Suggestions */}
        <Card className="p-6 md:w-2/3">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Award className="text-yellow-500" /> Lời khuyên cải thiện
          </h3>
          <ul className="space-y-3">
            {analysisResult.suggestions.map((sug, idx) => (
              <li
                key={idx}
                className="flex gap-3 items-start bg-yellow-50 p-3 rounded-lg border border-yellow-100"
              >
                <div className="mt-0.5 min-w-[20px]">
                  <Star size={18} className="text-yellow-600" />
                </div>
                <span className="text-gray-700 text-sm">{sug}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6 border-t-4 border-t-green-500">
          <h3 className="font-bold text-green-700 mb-4 flex items-center gap-2">
            <CheckCircle size={20} /> Điểm mạnh
          </h3>
          <ul className="space-y-2">
            {analysisResult.strengths.map((item, idx) => (
              <li
                key={idx}
                className="flex items-center gap-2 text-gray-600 text-sm"
              >
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>{" "}
                {item}
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-6 border-t-4 border-t-red-500">
          <h3 className="font-bold text-red-700 mb-4 flex items-center gap-2">
            <AlertTriangle size={20} /> Điểm cần khắc phục
          </h3>
          <ul className="space-y-2">
            {analysisResult.weaknesses.map((item, idx) => (
              <li
                key={idx}
                className="flex items-center gap-2 text-gray-600 text-sm"
              >
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>{" "}
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );

  const renderJobFit = () => (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-end mb-2">
          <h2 className="text-xl font-bold text-gray-800">
            Độ phù hợp với công việc
          </h2>
          <span className="text-2xl font-bold text-blue-600">
            {matchResult.score}%
          </span>
        </div>
        <ProgressBar value={matchResult.score} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="font-bold text-gray-800 mb-4">Từ khóa còn thiếu</h3>
          <p className="text-sm text-gray-500 mb-4">
            Những kỹ năng/từ khóa này xuất hiện trong JD nhưng chưa thấy trong
            CV của bạn:
          </p>
          <div className="flex flex-wrap gap-2">
            {matchResult.missingSkills.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-sm font-medium border border-red-100"
              >
                {skill}
              </span>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-bold text-gray-800 mb-4">
            Nhận định của Chuyên gia
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed bg-blue-50 p-4 rounded-lg">
            "{matchResult.advice}"
          </p>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-xs text-gray-500 italic">
              Mẹo: Hãy chỉnh sửa lại phần "Kỹ năng" và "Kinh nghiệm làm việc" để
              chèn các từ khóa còn thiếu một cách tự nhiên.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );

  const renderTips = () => (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in pb-10">
      <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
          <Lightbulb className="text-yellow-600" size={28} /> Cẩm nang Phỏng vấn
        </h2>
        <p className="text-gray-600">
          Những lưu ý "vàng" giúp bạn tự tin và ghi điểm tuyệt đối trong mắt nhà
          tuyển dụng.
        </p>
      </div>

      <div className="space-y-6">
        {/* Trước phỏng vấn */}
        <Card className="p-6 border-l-4 border-l-blue-500 shadow-md">
          <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
            <Clock size={20} /> Trước buổi phỏng vấn (Chuẩn bị)
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-semibold text-blue-700">
                Nghiên cứu & Kiến thức
              </h4>
              <ul className="space-y-2 text-sm text-gray-600 list-disc list-inside">
                <li>
                  Tìm hiểu kỹ về sản phẩm, văn hóa và đối thủ của công ty.
                </li>
                <li>Đọc kỹ lại JD để nắm rõ yêu cầu công việc.</li>
                <li>Chuẩn bị sẵn câu trả lời cho các câu hỏi phổ biến.</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-blue-700">
                Hậu cần & Trang phục
              </h4>
              <ul className="space-y-2 text-sm text-gray-600 list-disc list-inside">
                <li>
                  Chọn trang phục lịch sự, chuyên nghiệp (Business Casual).
                </li>
                <li>In sẵn 2-3 bản CV cứng (nếu phỏng vấn offline).</li>
                <li>
                  Kiểm tra Camera, Mic, Wifi 30 phút trước giờ (nếu online).
                </li>
                <li>Đến sớm hoặc online sớm ít nhất 10-15 phút.</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Trong phỏng vấn */}
        <Card className="p-6 border-l-4 border-l-green-500 shadow-md">
          <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center gap-2">
            <Smile size={20} /> Trong buổi phỏng vấn (Thực hiện)
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="font-semibold text-gray-700 mb-2">
                Thái độ & Ngôn ngữ cơ thể
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex gap-2 items-start">
                  <CheckCircle size={14} className="mt-1 text-green-500" /> Luôn
                  mỉm cười và duy trì giao tiếp mắt (Eye contact).
                </li>
                <li className="flex gap-2 items-start">
                  <CheckCircle size={14} className="mt-1 text-green-500" /> Ngồi
                  thẳng lưng, thể hiện sự tự tin nhưng không kiêu ngạo.
                </li>
                <li className="flex gap-2 items-start">
                  <CheckCircle size={14} className="mt-1 text-green-500" /> Lắng
                  nghe kỹ câu hỏi, không ngắt lời người phỏng vấn.
                </li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-gray-700 mb-2">
                Nội dung trả lời
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex gap-2 items-start">
                  <CheckCircle size={14} className="mt-1 text-green-500" /> Trả
                  lời trọng tâm, ngắn gọn, súc tích (1-2 phút/câu).
                </li>
                <li className="flex gap-2 items-start">
                  <CheckCircle size={14} className="mt-1 text-green-500" />{" "}
                  Trung thực về những gì mình biết và chưa biết.
                </li>
                <li className="flex gap-2 items-start">
                  <CheckCircle size={14} className="mt-1 text-green-500" />{" "}
                  <strong>Quan trọng:</strong> Hãy chuẩn bị câu hỏi ngược lại
                  cho NTD.
                </li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Sau phỏng vấn */}
        <Card className="p-6 border-l-4 border-l-purple-500 shadow-md">
          <h3 className="text-xl font-bold text-purple-800 mb-4 flex items-center gap-2">
            <Mail size={20} /> Sau buổi phỏng vấn (Kết thúc)
          </h3>
          <div className="space-y-4">
            <div className="bg-purple-50 p-4 rounded-lg">
              <h4 className="font-bold text-purple-700 mb-1">
                Gửi thư cảm ơn (Thank-you Letter)
              </h4>
              <p className="text-sm text-gray-600 mb-2">
                Gửi email cảm ơn trong vòng 24h sau buổi phỏng vấn. Đây là cơ
                hội để bạn nhắc lại sự quan tâm của mình và tạo ấn tượng chuyên
                nghiệp.
              </p>
              <div className="text-xs bg-white p-2 rounded border border-purple-100 text-gray-500 italic">
                "Cảm ơn anh/chị [Tên] đã dành thời gian phỏng vấn em hôm nay. Em
                rất ấn tượng với [Điều gì đó về công ty]..."
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
              <ul className="list-disc list-inside space-y-1">
                <li>
                  Tự đánh giá lại buổi phỏng vấn: Những câu hỏi nào mình trả lời
                  chưa tốt?
                </li>
                <li>
                  Nếu sau 1 tuần chưa có phản hồi, hãy gửi email hỏi thăm
                  (Follow-up) lịch sự.
                </li>
              </ul>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  Thông báo cho người tham chiếu (Reference) nếu NTD yêu cầu.
                </li>
                <li>Giữ thái độ chuyên nghiệp dù kết quả là Đậu hay Trượt.</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  const renderInterview = () => (
    <div className="max-w-4xl mx-auto h-[calc(100vh-80px)] md:h-[600px] flex flex-col bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
      <div className="bg-blue-600 p-4 text-white flex justify-between items-center">
        <div>
          <h2 className="font-bold text-lg flex items-center gap-2">
            <MessageSquare size={20} /> Phòng Phỏng Vấn Ảo
          </h2>
          <p className="text-blue-200 text-xs">
            Mô phỏng phỏng vấn dựa trên JD bạn đã cung cấp.
          </p>
        </div>
        {!interviewStarted && (
          <Button
            variant="secondary"
            onClick={startInterview}
            className="text-xs py-1 px-3"
          >
            Bắt đầu ngay
          </Button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4">
        {!interviewStarted ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-500 text-center p-8">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-blue-500">
              <MessageSquare size={32} />
            </div>
            <h3 className="text-lg font-bold text-gray-700 mb-2">
              Sẵn sàng luyện tập?
            </h3>
            <p className="max-w-md mb-6">
              Hệ thống sẽ đóng vai nhà tuyển dụng và hỏi bạn các câu hỏi liên
              quan đến vị trí này. Bạn sẽ nhận được phản hồi ngay lập tức.
            </p>
            <Button onClick={startInterview}>Bắt đầu Phỏng vấn</Button>
          </div>
        ) : (
          <>
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-xl text-sm leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-blue-600 text-white rounded-br-none"
                      : "bg-white text-gray-800 border border-gray-200 shadow-sm rounded-bl-none"
                  }`}
                >
                  {msg.text.split("\n").map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      {i < msg.text.split("\n").length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      <div className="p-4 bg-white border-t border-gray-200">
        <div className="flex gap-2">
          <input
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            disabled={!interviewStarted}
            placeholder={
              interviewStarted
                ? "Nhập câu trả lời của bạn..."
                : "Nhấn 'Bắt đầu' để chat..."
            }
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none disabled:bg-gray-100 text-sm"
          />
          <Button
            onClick={handleSendMessage}
            disabled={!currentInput.trim() || !interviewStarted}
            className="px-4"
          >
            <Send size={18} />
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col md:flex-row text-gray-800">
      {renderSidebar()}

      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <header className="mb-8 flex justify-between items-center md:hidden">
          <div className="font-bold text-xl text-blue-600">CV Coach Pro</div>
        </header>

        {activeTab === "input" && renderInputSection()}
        {activeTab === "analyze" && renderAnalysis()}
        {activeTab === "match" && renderJobFit()}
        {activeTab === "interview" && renderInterview()}
        {activeTab === "tips" && renderTips()}
      </main>
    </div>
  );
}

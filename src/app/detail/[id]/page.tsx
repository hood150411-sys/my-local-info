import Link from "next/link";
import { notFound } from "next/navigation";

// 데이터 타입 정의
type Item = {
  id: number;
  name: string;
  category: string;
  startDate: string;
  endDate: string;
  location: string;
  target: string;
  summary: string;
  originalLink: string;
};

// Next.js 정적 빌드를 위한 generateStaticParams
export async function generateStaticParams() {
  try {
    const res = await fetch("http://localhost:3000/data/local-info.json");
    const data: Item[] = await res.json();
    return data.map((item) => ({
      id: item.id.toString(),
    }));
  } catch (error) {
    console.error("Error generating static params:", error);
    return [];
  }
}

export default async function DetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  
  // 데이터 불러오기
  let data: Item[] = [];
  try {
    const res = await fetch("http://localhost:3000/data/local-info.json", {
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      data = await res.json();
    }
  } catch (error) {
    console.error("데이터를 불러오는 중 오류 발생:", error);
  }

  // ID와 일치하는 항목 찾기
  const item = data.find((d) => d.id.toString() === id);

  if (!item) {
    notFound(); // 항목이 없으면 404 페이지 렌더링
  }

  const isEvent = item.category.includes("행사");

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f4f8] to-[#e2e8f0] text-slate-800 font-sans tracking-tight py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        
        {/* 뒤로 가기 링크 */}
        <Link 
          href="/" 
          className="inline-flex items-center text-slate-500 hover:text-blue-600 mb-6 font-medium transition-colors"
        >
          &larr; 목록으로 돌아가기
        </Link>
        
        {/* 상세 정보 카드 */}
        <article className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          
          {/* 헤더 섹션 */}
          <div className={`p-8 md:p-10 border-b ${isEvent ? 'border-blue-100 bg-blue-50/30' : 'border-indigo-100 bg-indigo-50/30'}`}>
            <div className={`inline-block text-xs font-bold px-3 py-1.5 rounded-full mb-4 uppercase tracking-wider ${isEvent ? 'bg-blue-100 text-blue-700' : 'bg-indigo-100 text-indigo-700'}`}>
              {item.category}
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-snug mb-2">
              {item.name}
            </h1>
          </div>

          {/* 본문 섹션 */}
          <div className="p-8 md:p-10">
            {/* 요약 정보 박스 */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/60 mb-8 space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl mt-0.5">{isEvent ? '📅' : '⏰'}</span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-500">기간</h3>
                  <p className="text-lg font-bold text-slate-800">{item.startDate} ~ {item.endDate}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="text-2xl mt-0.5">{isEvent ? '📍' : '🏢'}</span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-500">{isEvent ? '장소' : '접수/문의'}</h3>
                  <p className="text-lg font-medium text-slate-800">{item.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-2xl mt-0.5">{isEvent ? '👥' : '✅'}</span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-500">대상</h3>
                  <p className="text-lg font-medium text-slate-800">{item.target}</p>
                </div>
              </div>
            </div>

            {/* 상세 설명 */}
            <div className="mb-10">
              <h3 className="text-xl font-bold text-slate-800 mb-4 border-b-2 border-slate-100 pb-2">상세 안내</h3>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed text-lg whitespace-pre-line">
                  {item.summary}
                </p>
                <div className="mt-6 p-4 bg-yellow-50 rounded-xl border border-yellow-100 text-yellow-800 text-sm">
                  <p className="font-medium flex items-center gap-2">
                    <span className="text-lg">💡</span> 
                    알려드립니다
                  </p>
                  <p className="mt-1 ml-7">해당 내용은 정보 제공용으로 작성되었으며, 자세한 사항이나 접수 방법은 원본 사이트를 통해 반드시 확인해주시기 바랍니다.</p>
                </div>
              </div>
            </div>

            {/* 원본 링크 버튼 */}
            <div className="flex justify-center">
              <a 
                href={item.originalLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 w-full sm:w-auto ${isEvent ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/30' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/30'}`}
              >
                원본 사이트 자세히 보기 &rarr;
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

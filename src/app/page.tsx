import Image from "next/image";
import Link from "next/link";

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

export default async function Home() {
  // 실제 환경에서는 API 호출로 데이터를 가져옵니다. 
  // 여기서는 로컬에 저장된 JSON 파일을 불러옵니다.
  let data: Item[] = [];
  try {
    const res = await fetch("http://localhost:3000/data/local-info.json", {
      next: { revalidate: 3600 }, // 1시간마다 캐시 갱신
    });
    if (res.ok) {
      data = await res.json();
    }
  } catch (error) {
    console.error("데이터를 불러오는 중 오류 발생:", error);
  }

  // 데이터 분류 (행사/축제 vs 지원금/혜택)
  const events = data.filter((item) => item.category === "행사/축제");
  const supports = data.filter((item) => item.category === "지원금/혜택");

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f4f8] to-[#e2e8f0] text-slate-800 font-sans tracking-tight">
      {/* 상단 헤더 */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-8 shadow-lg sticky top-0 z-10 backdrop-blur-sm bg-opacity-95">
        <div className="container mx-auto px-4 max-w-5xl">
          <h1 className="text-3xl md:text-4xl font-extrabold flex items-center justify-center gap-3 tracking-tight">
            <span>✨</span> 
            <span className="drop-shadow-sm">성남시 생활 정보</span> 
            <span>✨</span>
          </h1>
          <p className="text-center mt-3 text-blue-100 text-sm md:text-base font-medium opacity-90">
            우리 동네의 유용한 행사와 혜택을 한눈에 확인하세요!
          </p>
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="container mx-auto px-4 py-12 max-w-5xl">
        
        {/* 행사/축제 섹션 */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8 pl-2">
            <span className="text-3xl drop-shadow-sm">🎉</span>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">
              이번 달 행사 / 축제
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {events.length > 0 ? (
              events.map((item) => (
                <div key={item.id} className="group bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col h-full border border-slate-100">
                  <div className="p-6 flex-grow">
                    <div className="inline-block bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1.5 rounded-full mb-4 uppercase tracking-wider">
                      {item.category}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors">{item.name}</h3>
                    <p className="text-sm text-slate-600 mb-6 line-clamp-3 leading-relaxed">
                      {item.summary}
                    </p>
                    <div className="text-sm text-slate-500 space-y-3 mt-auto bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <p className="flex items-center gap-2">
                        <span className="text-emerald-500 text-lg">📅</span> 
                        <span className="font-bold text-slate-800 text-base">{item.startDate} ~ {item.endDate}</span>
                      </p>
                      <p className="flex items-start gap-2 pt-2 border-t border-slate-200/60">
                        <span className="text-slate-400">📍</span> 
                        <span className="font-semibold text-slate-700 w-10">장소</span> 
                        <span className="flex-1">{item.location}</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <span className="text-slate-400">👥</span> 
                        <span className="font-semibold text-slate-700 w-10">대상</span> 
                        <span className="flex-1">{item.target}</span>
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-50 border-t border-slate-100 p-5 mt-auto">
                    <Link 
                      href={`/detail/${item.id}`} 
                      className="block text-center w-full px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-base font-bold rounded-xl shadow-sm hover:shadow transition-all"
                    >
                      상세 안내 보기 &rarr;
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-16 text-slate-500 bg-white rounded-2xl shadow-sm border border-dashed border-slate-300">
                <p className="text-lg font-medium">현재 등록된 행사가 없습니다.</p>
              </div>
            )}
          </div>
        </section>

        {/* 지원금/혜택 섹션 */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-8 pl-2">
            <span className="text-3xl drop-shadow-sm">💡</span>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">
              지원금 / 혜택 정보
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {supports.length > 0 ? (
              supports.map((item) => (
                <div key={item.id} className="group bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col h-full border border-slate-100">
                  <div className="p-6 flex-grow">
                    <div className="inline-block bg-indigo-50 text-indigo-600 text-xs font-bold px-3 py-1.5 rounded-full mb-4 uppercase tracking-wider">
                      {item.category}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 leading-snug group-hover:text-indigo-600 transition-colors">{item.name}</h3>
                    <p className="text-sm text-slate-600 mb-6 line-clamp-3 leading-relaxed">
                      {item.summary}
                    </p>
                    <div className="text-sm text-slate-600 space-y-2.5 mt-auto bg-slate-50 p-4 rounded-xl border border-slate-200/60">
                      <p className="flex items-start gap-2">
                        <span className="text-indigo-400">✅</span> 
                        <span className="font-semibold text-slate-800 min-w-[36px]">대상</span> 
                        <span>{item.target}</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <span className="text-indigo-400">🏢</span> 
                        <span className="font-semibold text-slate-800 min-w-[36px]">접수</span> 
                        <span>{item.location}</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <span className="text-indigo-400">⏰</span> 
                        <span className="font-semibold text-slate-800 min-w-[36px]">기간</span> 
                        <span>{item.startDate} ~ {item.endDate}</span>
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-50 border-t border-slate-100 p-5 mt-auto">
                    <Link 
                      href={`/detail/${item.id}`} 
                      className="block text-center w-full px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-sm hover:shadow transition-all"
                    >
                      지원 내용 및 신청 방법 확인 &rarr;
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-16 text-slate-500 bg-white rounded-2xl shadow-sm border border-dashed border-slate-300">
                <p className="text-lg font-medium">현재 등록된 지원금 정보가 없습니다.</p>
              </div>
            )}
          </div>
        </section>

      </main>

      {/* 하단 푸터 */}
      <footer className="bg-slate-100 border-t border-slate-200 py-10 mt-16 text-center text-sm text-slate-500">
        <div className="container mx-auto px-4">
          <p className="mb-2 font-medium">본 사이트의 정보는 공공데이터포털 및 지자체 홈페이지를 참고하여 작성되었습니다.</p>
          <p className="mb-6">데이터 마지막 업데이트: <span className="font-semibold text-slate-700">2026.03.17</span></p>
          <p className="text-xs text-slate-400 font-medium">© 2026 우리 동네 생활 정보. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

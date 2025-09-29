export default function AuthCodeError() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">認証エラー</h1>
        <p className="text-gray-600 mb-4">
          Googleログインでエラーが発生しました。
        </p>
        <a 
          href="/login" 
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          ログインページに戻る
        </a>
      </div>
    </div>
  )
}

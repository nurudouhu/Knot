import React, { useState } from 'react';

export default function KnotApp() {
  const [currentTab, setCurrentTab] = useState('timeline');
  
  // タイムライン用の投稿データ
  const [posts, setPosts] = useState([
    { id: 1, user: '管理人', content: 'Knotへようこそ！ここはのんびり雑談したり、好きなことを語り合う場所です。', time: '10分前' },
    { id: 2, user: 'お茶好き', content: '今日入れたほうじ茶が香ばしくて最高でした。みんなは何飲んでる？', time: '3分前' },
  ]);
  const [newPost, setNewPost] = useState('');

  // サークルデータ
  const [circles, setCircles] = useState([
    { id: 1, name: '深夜の音楽鑑賞会', description: '作業用BGMやおすすめの曲をシェアする部屋', members: 12 },
    { id: 2, name: 'まったり読書部', description: '今読んでる本や積読の自慢をしよう', members: 8 },
  ]);

  // 投稿追加の処理
  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!newPost.trim()) return;
    const post = {
      id: posts.length + 1,
      user: 'あなた',
      content: newPost,
      time: 'たった今',
    };
    setPosts([post, ...posts]);
    setNewPost('');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f7f9fa', color: '#333', fontFamily: 'sans-serif' }}>
      {/* ヘッダー */}
      <header style={{ backgroundColor: '#fff', borderBottom: '1px solid #e1e8ed', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '24px', color: '#2C5E8A' }}>knot</h1>
        <span style={{ fontSize: '14px', color: '#657786' }}>ゆるいつながりの居場所</span>
      </header>

      {/* メインレイアウト */}
      <div style={{ display: 'flex', maxWidth: '900px', margin: '0 auto', padding: '24px 16px', gap: '24px' }}>
        
        {/* サイドナビゲーション */}
        <nav style={{ width: '200px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button 
            onClick={() => setCurrentTab('timeline')}
            style={{ padding: '12px 16px', textAlign: 'left', border: 'none', borderRadius: '8px', backgroundColor: currentTab === 'timeline' ? '#e8f0fe' : 'transparent', color: currentTab === 'timeline' ? '#1a73e8' : '#333', cursor: 'pointer', fontWeight: 'bold' }}>
            🏠 タイムライン
          </button>
          <button 
            onClick={() => setCurrentTab('circles')}
            style={{ padding: '12px 16px', textAlign: 'left', border: 'none', borderRadius: '8px', backgroundColor: currentTab === 'circles' ? '#e8f0fe' : 'transparent', color: currentTab === 'circles' ? '#1a73e8' : '#333', cursor: 'pointer', fontWeight: 'bold' }}>
            ⭕ サークル
          </button>
          <button 
            onClick={() => setCurrentTab('chat')}
            style={{ padding: '12px 16px', textAlign: 'left', border: 'none', borderRadius: '8px', backgroundColor: currentTab === 'chat' ? '#e8f0fe' : 'transparent', color: currentTab === 'chat' ? '#1a73e8' : '#333', cursor: 'pointer', fontWeight: 'bold' }}>
            💬 チャット
          </button>
        </nav>

        {/* コンテンツエリア */}
        <main style={{ flex: 1, backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e1e8ed', padding: '24px' }}>
          
          {/* 1. タイムラインタブ */}
          {currentTab === 'timeline' && (
            <div>
              <h2 style={{ marginTop: 0, fontSize: '18px' }}>ホームタイムライン</h2>
              <form onSubmit={handlePostSubmit} style={{ marginBottom: '24px' }}>
                <textarea 
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  placeholder="いまどうしてる？（ゆるにつぶやこう）" 
                  rows="3"
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ccd6dd', resize: 'none', boxSizing: 'border-box' }}
                />
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
                  <button type="submit" style={{ backgroundColor: '#1a73e8', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '20px', cursor: 'pointer', fontWeight: 'bold' }}>
                    つぶやく
                  </button>
                </div>
              </form>

              <div>
                {posts.map(p => (
                  <div key={p.id} style={{ borderBottom: '1px solid #f0f4f8', padding: '16px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <strong style={{ fontSize: '14px' }}>{p.user}</strong>
                      <span style={{ fontSize: '12px', color: '#888' }}>{p.time}</span>
                    </div>
                    <p style={{ margin: 0, fontSize: '15px', lineHeight: '1.5' }}>{p.content}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. サークルタブ */}
          {currentTab === 'circles' && (
            <div>
              <h2 style={{ marginTop: 0, fontSize: '18px' }}>サークル一覧</h2>
              <p style={{ color: '#666', fontSize: '14px' }}>興味のあるテーマに参加して、仲間とつながろう。</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
                {circles.map(c => (
                  <div key={c.id} style={{ border: '1px solid #e1e8ed', borderRadius: '8px', padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h3 style={{ margin: '0 0 4px 0', fontSize: '16px', color: '#1a73e8' }}>{c.name}</h3>
                      <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>{c.description}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ display: 'block', fontSize: '12px', color: '#888', marginBottom: '8px' }}>メンバー {c.members}人</span>
                      <button style={{ backgroundColor: '#fff', border: '1px solid #1a73e8', color: '#1a73e8', padding: '6px 12px', borderRadius: '16px', cursor: 'pointer', fontSize: '12px' }}>参加する</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. チャットタブ */}
          {currentTab === 'chat' && (
            <div>
              <h2 style={{ marginTop: 0, fontSize: '18px' }}>雑談ルーム（チャット）</h2>
              <div style={{ height: '250px', border: '1px solid #e1e8ed', borderRadius: '8px', padding: '16px', overflowY: 'auto', backgroundColor: '#fafbfc', marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ alignSelf: 'flex-start', backgroundColor: '#fff', padding: '8px 12px', borderRadius: '12px', border: '1px solid #e1e8ed', maxWidth: '70%' }}>
                  <span style={{ fontSize: '11px', color: '#888', display: 'block' }}>お茶好き</span>
                  こんにちは！気軽にお話ししましょ〜
                </div>
                <div style={{ alignSelf: 'flex-end', backgroundColor: '#e8f0fe', padding: '8px 12px', borderRadius: '12px', maxWidth: '70%' }}>
                  こんにちは！参加しました！
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input type="text" placeholder="メッセージを入力..." style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #ccd6dd' }} />
                <button style={{ backgroundColor: '#1a73e8', color: '#fff', border: 'none', padding: '0 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>送信</button>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}

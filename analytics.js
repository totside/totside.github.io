// Google Analytics（GA4）：收集官網的匿名瀏覽數據
// 隱私設定比照童行的 App：關閉 Google Signals 與廣告個人化，廣告相關的同意預設拒絕

// 評估 ID：與童行動動腦網頁版共用同一條網頁資料串流（見 kid-puzzle 的 lib/firebase_options.dart）；留空時不載入 GA
const GA_ID = "G-VWMRLEQHPG";

if (GA_ID) {
	window.dataLayer = window.dataLayer || [];
	window.gtag = function () {
		window.dataLayer.push(arguments);
	};

	gtag("consent", "default", {
		ad_storage: "denied",
		ad_user_data: "denied",
		ad_personalization: "denied",
		analytics_storage: "granted",
	});
	gtag("js", new Date());
	gtag("config", GA_ID, {
		// 不加 cookie_prefix：與童行動動腦網頁版是同一條串流，刻意共用 _ga cookie，讓兩邊的訪客 ID 相通
		allow_google_signals: false,
		allow_ad_personalization_signals: false,
	});

	const script = document.createElement("script");
	script.async = true;
	script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
	document.head.appendChild(script);

	// App 連結的點擊：APK 下載不在 GA 自動追蹤的檔案下載副檔名內，網頁版又是同網域，所以自己送事件
	document.addEventListener("click", (event) => {
		const link = event.target.closest("a[data-ga-app]");
		if (!link) return;
		gtag("event", "app_link_click", {
			target_app: link.dataset.gaApp,
			link_type: link.dataset.gaLink,
		});
	});
}

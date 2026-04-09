module.exports = [
"[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Chat
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
const QUICK_REPLIES = [
    "Je veux refaire ma douche",
    "Quel budget prévoir ?",
    "Petite salle de bain"
];
const MOCK_RESPONSES = [
    {
        triggers: [
            "douche",
            "shower"
        ],
        reply: "Super projet ! Pour vous guider au mieux — votre salle de bain fait quelle superficie ? Et vous avez un budget en tête ?"
    },
    {
        triggers: [
            "budget",
            "prix",
            "coût"
        ],
        reply: "Ça dépend du projet. Pour une rénovation complète, comptez entre 800€ et 3000€ selon les produits. Vous avez une fourchette en tête ?"
    },
    {
        triggers: [
            "petite",
            "petit",
            "m²",
            "m2"
        ],
        reply: "Pas de souci. Une douche à l'italienne avec paroi fixe est souvent la meilleure option en petit espace. Votre salle fait combien de m² ?"
    },
    {
        triggers: [
            "bonjour",
            "salut",
            "hello"
        ],
        reply: "Bonjour ! Ravi de vous aider. Vous avez un projet de rénovation en tête ?"
    },
    {
        triggers: [
            "merci"
        ],
        reply: "Avec plaisir ! N'hésitez pas si vous avez d'autres questions."
    }
];
const DEFAULT_REPLIES = [
    "Bonne question. Pouvez-vous me préciser votre budget et la superficie de votre salle de bain ?",
    "Je vois. Vous cherchez plutôt un style moderne épuré ou quelque chose de plus classique ?",
    "Avez-vous déjà des produits en tête ou vous partez de zéro ?"
];
function getTime() {
    return new Date().toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit"
    });
}
function getReply(text, idx) {
    const lower = text.toLowerCase();
    for (const r of MOCK_RESPONSES){
        if (r.triggers.some((t)=>lower.includes(t))) return r.reply;
    }
    return DEFAULT_REPLIES[idx % DEFAULT_REPLIES.length];
}
function Chat() {
    const [messages, setMessages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([
        {
            id: 0,
            role: "bot",
            content: "Bonjour ! Je suis CastorBot, votre conseiller salle de bain. Par où on commence ?",
            time: getTime()
        }
    ]);
    const [input, setInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [typing, setTyping] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showQuick, setShowQuick] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [replyIdx, setReplyIdx] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const bottomRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [
        messages,
        typing
    ]);
    const send = (text)=>{
        if (!text.trim()) return;
        setShowQuick(false);
        setInput("");
        const userMsg = {
            id: Date.now(),
            role: "user",
            content: text,
            time: getTime()
        };
        setMessages((prev)=>[
                ...prev,
                userMsg
            ]);
        setTyping(true);
        setTimeout(()=>{
            setTyping(false);
            const reply = getReply(text, replyIdx);
            setReplyIdx((i)=>i + 1);
            const botMsg = {
                id: Date.now() + 1,
                role: "bot",
                content: reply,
                time: getTime()
            };
            setMessages((prev)=>[
                    ...prev,
                    botMsg
                ]);
        }, 1200);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full max-w-xl px-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white rounded-2xl overflow-hidden shadow-lg",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-[#0078D7] px-4 py-3 flex items-center gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-8 h-8 rounded-full bg-[#F2CB05] flex items-center justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                width: "14",
                                height: "14",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: "#323C41",
                                strokeWidth: "2.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
                                }, void 0, false, {
                                    fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                    lineNumber: 104,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                lineNumber: 102,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                            lineNumber: 101,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-white text-sm font-medium",
                                    children: "CastorBot"
                                }, void 0, false, {
                                    fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                    lineNumber: 108,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "w-1.5 h-1.5 rounded-full bg-green-400 inline-block"
                                        }, void 0, false, {
                                            fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                            lineNumber: 110,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-white/60 text-xs",
                                            children: "En ligne"
                                        }, void 0, false, {
                                            fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                            lineNumber: 111,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                    lineNumber: 109,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                            lineNumber: 107,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                    lineNumber: 100,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-[#f4f5f7] px-4 py-4 h-80 overflow-y-auto flex flex-col gap-3",
                    children: [
                        messages.map((msg)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `flex gap-2 items-end ${msg.role === "user" ? "flex-row-reverse" : ""}`,
                                children: [
                                    msg.role === "bot" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-7 h-7 rounded-full bg-[#0078D7] flex items-center justify-center flex-shrink-0",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            width: "12",
                                            height: "12",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            stroke: "white",
                                            strokeWidth: "2.5",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
                                            }, void 0, false, {
                                                fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                                lineNumber: 124,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                            lineNumber: 122,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                        lineNumber: 121,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col gap-1 max-w-[78%]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: `px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${msg.role === "bot" ? "bg-white text-[#323C41] rounded-bl-sm border border-black/5" : "bg-[#0078D7] text-white rounded-br-sm"}`,
                                                children: msg.content
                                            }, void 0, false, {
                                                fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                                lineNumber: 129,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `text-[10px] text-[#323C41]/30 ${msg.role === "user" ? "text-right" : ""}`,
                                                children: msg.time
                                            }, void 0, false, {
                                                fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                                lineNumber: 136,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                        lineNumber: 128,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, msg.id, true, {
                                fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                lineNumber: 119,
                                columnNumber: 13
                            }, this)),
                        typing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2 items-end",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-7 h-7 rounded-full bg-[#0078D7] flex items-center justify-center flex-shrink-0",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        width: "12",
                                        height: "12",
                                        viewBox: "0 0 24 24",
                                        fill: "none",
                                        stroke: "white",
                                        strokeWidth: "2.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
                                        }, void 0, false, {
                                            fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                            lineNumber: 148,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                        lineNumber: 146,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                    lineNumber: 145,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white border border-black/5 px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1.5 items-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "w-1.5 h-1.5 rounded-full bg-[#0078D7] animate-bounce [animation-delay:0ms]"
                                        }, void 0, false, {
                                            fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                            lineNumber: 152,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "w-1.5 h-1.5 rounded-full bg-[#0078D7] animate-bounce [animation-delay:150ms]"
                                        }, void 0, false, {
                                            fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                            lineNumber: 153,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "w-1.5 h-1.5 rounded-full bg-[#0078D7] animate-bounce [animation-delay:300ms]"
                                        }, void 0, false, {
                                            fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                            lineNumber: 154,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                    lineNumber: 151,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                            lineNumber: 144,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            ref: bottomRef
                        }, void 0, false, {
                            fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                            lineNumber: 158,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                    lineNumber: 117,
                    columnNumber: 9
                }, this),
                showQuick && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "px-4 py-2 bg-[#f4f5f7] flex gap-2 flex-wrap border-t border-black/5",
                    children: QUICK_REPLIES.map((q)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>send(q),
                            className: "text-xs px-3 py-1.5 rounded-full border border-[#0078D7] text-[#0078D7] bg-white hover:bg-[#0078D7] hover:text-white transition-colors",
                            children: q
                        }, q, false, {
                            fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                            lineNumber: 165,
                            columnNumber: 15
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                    lineNumber: 163,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "px-3 py-3 bg-white border-t border-black/5 flex gap-2 items-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            type: "text",
                            value: input,
                            onChange: (e)=>setInput(e.target.value),
                            onKeyDown: (e)=>e.key === "Enter" && send(input),
                            placeholder: "Posez votre question...",
                            className: "flex-1 bg-[#f4f5f7] rounded-full px-4 py-2 text-sm text-[#323C41] outline-none focus:ring-2 focus:ring-[#0078D7]/30 placeholder:text-[#323C41]/30"
                        }, void 0, false, {
                            fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                            lineNumber: 178,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>send(input),
                            className: "w-9 h-9 bg-[#0078D7] rounded-full flex items-center justify-center hover:bg-[#0069c0] active:scale-95 transition-all flex-shrink-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                width: "14",
                                height: "14",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: "white",
                                strokeWidth: "2.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                        x1: "22",
                                        y1: "2",
                                        x2: "11",
                                        y2: "13"
                                    }, void 0, false, {
                                        fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                        lineNumber: 192,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$projects$2f$B$2d$AIA$2d$210$2d$MPL$2d$2$2d$1$2d$eliza$2d$4$2f$landing$2d$page$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                                        points: "22 2 15 22 11 13 2 9 22 2"
                                    }, void 0, false, {
                                        fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                        lineNumber: 193,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                                lineNumber: 190,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                            lineNumber: 186,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
                    lineNumber: 177,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
            lineNumber: 98,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/app/components/Chat.tsx",
        lineNumber: 97,
        columnNumber: 5
    }, this);
}
}),
"[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/projects/B-AIA-210-MPL-2-1-eliza-4/landing-page/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime;
}),
];

//# sourceMappingURL=projects_B-AIA-210-MPL-2-1-eliza-4_landing-page_0j5uuto._.js.map
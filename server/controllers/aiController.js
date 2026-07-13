// AI Writing Assistant Controller
// Kaydaz l Anthropic API bach ysa3ed l-kouttab f: kmala, tahssin, tsih l-ghlat, w ideas.

const ANTHROPIC_API_URL = "https://api.anthropic.com/v1/messages";
const MODEL = "claude-sonnet-5";

// Prompts dyal system based 3la l-action li bghaha l-user
function buildSystemPrompt(action, language) {
    const langNote = language
        ? `Jaweb w kteb b nafss l-lougha li kayn biha text dyal l-user (${language}), matbdlch l-lougha.`
        : `Jaweb b nafss l-lougha li kayn biha text dyal l-user (Arabic, French wla English), matbdlch l-lougha.`;

    const base = `Nta assistant kayssa3ed l-kouttab dyal riwayat (novels) f platform smitha "Oktob". ${langNote} Khass l-jawab ykoun ghi l-content dyal l-riwaya, bla mo3arafa, bla "Here is", bla titre, bla markdown.`;

    switch (action) {
        case "continue":
            return `${base}\nKhdmtek: kmml l-qissa mnin wqf l-kateb, b style w tone li mcha bihom, f 2-4 jomal ghi (paragraph wahd sghir), bach l-kateb yqder ykml howa b rasso.`;
        case "improve":
            return `${base}\nKhdmtek: 3awd sowb had l-paragraph (rephrase/amelioration) bach ykoun kteb b style adabi ahssen, ghani f description, bla ma tbeddel l-ma3na aw l-évènements dyal l-qissa. Radd ghi la version l-jdida.`;
        case "grammar":
            return `${base}\nKhdmtek: sahi ghi l-ghlat dyal l-lougha (grammar, orthographe, ponctuation) f had l-paragraph, bla matbeddel style aw ma3na. Radd ghi text msahi.`;
        case "ideas":
            return `${base}\nKhdmtek: 3tini 3 ideas mokhtasrin (chaque idea f jomla wahda) fash ymken l-qissa tkml mn ba3d had l-paragraph. Kteb ghi liste b "-" qbel kol idea, bla ziyada.`;
        default:
            return base;
    }
}

exports.assistWriting = async (req, res) => {
    try {
        const { action, language } = req.body;
        const text = req.body.text || req.body.content;

        const validActions = ["continue", "improve", "grammar", "ideas"];
        if (!action || !validActions.includes(action)) {
            return res.status(400).json({ message: "Action ghalta. Khass tkoun: continue, improve, grammar aw ideas." });
        }
        if (!text || !text.trim()) {
            return res.status(400).json({ message: "3afak kteb chi haja qbel ma tstaadi l-AI." });
        }
        if (!process.env.ANTHROPIC_API_KEY) {
            return res.status(500).json({ message: "AI mamfa3lach. Khass l-admin dyal server ydir ANTHROPIC_API_KEY f .env." });
        }

        const systemPrompt = buildSystemPrompt(action, language);

        const response = await fetch(ANTHROPIC_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-api-key": process.env.ANTHROPIC_API_KEY,
                "anthropic-version": "2023-06-01"
            },
            body: JSON.stringify({
                model: MODEL,
                max_tokens: 400,
                system: systemPrompt,
                messages: [
                    { role: "user", content: text.slice(-4000) } // ghi last 4000 characters bach mabqach kbira bezaf
                ]
            })
        });

        const data = await response.json();

        if (!response.ok) {
            console.error("Anthropic API error:", data);
            return res.status(502).json({ message: "L-AI ma jawebch daba, 3awd 7awel." });
        }

        const aiText = (data.content || [])
            .filter(block => block.type === "text")
            .map(block => block.text)
            .join("\n")
            .trim();

        res.status(200).json({ result: aiText });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Chi mochkil sra m3a AI assistant." });
    }
};

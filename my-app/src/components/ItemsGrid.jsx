import ItemCard from "./ItemCard";
import ShopFooter from "./ShopFooter";

export default function ItemsGrid() {
    return (
        <div className="bg-surface-container-lowest rounded-xl p-8 pillow-shadow min-h-[600px] flex flex-col">

            <div className="flex gap-2 p-2 bg-surface-container-low rounded-lg mb-8">
                <button className="flex-1 py-4 px-2 bg-primary text-on-primary rounded-lg font-headline font-bold flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined">checkroom</span>
                    Paltarlar
                </button>

                <button className="flex-1 py-4 px-2 hover:bg-surface-container-high rounded-lg font-headline font-bold text-on-surface-variant flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined">apparel</span>
                    Papaqlar
                </button>

                <button className="flex-1 py-4 px-2 hover:bg-surface-container-high rounded-lg font-headline font-bold text-on-surface-variant flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined">rebase_edit</span>
                    Aksesuarlar
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 flex-grow">

                <ItemCard
                    type="selected"
                    title="Mavi Köynək"
                    img="https://lh3.googleusercontent.com/aida-public/AB6AXuDCcoXbn38_1zRn9Y5Jq2dnlDJC-xsKH8lat7_UUchEh4D2pFtvMu2v3SHvREy6Haft-_E2mWH1PDIa6qVED1YAjz_MsTgQCIluuYyIBcyfYEv2L31204U9Z-ocGm_Y40IKvQ7afoMztNejY0twjxuNwetkr4idX95Smq-lrn_7iHusXn6GTJ714OSfmWCtxMATBKghYqqTTxfniCoKXIEcjBCp-aUqAjpIXcXXzJ8KzE1Snhfdr-AcZk8makiJIiEcg2F6GyXOJTVh"
                />

                <ItemCard
                    title="Kosmos Kostyumu"
                    price="450"
                    img="https://lh3.googleusercontent.com/aida-public/AB6AXuCkSmWPqOLml_xFPJn2a-8lk8LcVEcfyZfM6EfvcdBG3nMPSbWbdXnm6c9CTtrSwkh3-_5FmrJT1D0_u2TVqzNyazEgNZD_KAIwf3P9YDVOJeIDQoZhnK-78M6oCdx8Zi_pwKECqMBfoB2JhZ_u4NLwOFduJCa96ZLt9PiACZqJloO60lJpzD5B3KBeaO-VgkIANAvMiKXh_2YIOXEqVkg2-SJccEBhTD0MMbm3601O6a_5eN81mueZq7bNx1AgKfLDORQzI693RE6v"
                />

                <ItemCard
                    type="locked"
                    title="Əjdaha Kürkü"
                    img="https://lh3.googleusercontent.com/aida-public/AB6AXuDuH8kVjvi6nIqnr9oUNOmEeJexGlDtq-bIcekvY36_MNgqvvm-zdweL0_k9JyWwAR_zPFMMUA0Ge5bjXFXOzGPQi-UQ6YfCvRwO0dqEUZQG1FAXj9keniqtskvCPrnE7Fzw9jsLZsHVeTvYsTEd-tQdsBVC6-qO1ToWPx_ZQsxn6Lsvinva9NHIxhy89nWHbiTw9hb0LgFvLJVu3nxYi4eEsi123lt3oOxTHOr2GQ1b6tZv6QX24xNPHMW7R15t557dvgs2u4_Hv4b"
                />

                <ItemCard title="Gizli Ninja" price="800" img="https://lh3.googleusercontent.com/aida-public/AB6AXuC6MNEEWDr353VrnhjIJ9Z5XslTmyF6I6m1m6k1QvQysv5M1OKsOkk5OKXvo7M2nhmFK0hFfNjA92SmtEqeVChn6wnH-r_rqhHUr3Y8wGbp8sdsj2CZDEw4qk-bjwHByPZ5N0kfuxFDmH3EHDEKn9mjUvnFPp-2qqRjH1ojasYOLg2v2m78W7KGou22oR1trJXqL_KhcJFCJ49w9QcpTXSSJh7aymwHqqbOejVBf9ewXV9LvgBuhBz3kC0vbETMMEB868C5MwGRpGYZ" />

                <ItemCard title="Safari Geyimi" price="300" img="https://lh3.googleusercontent.com/aida-public/AB6AXuCwJDNVueNJ8koJ9btyEF5R72mNvQQV-aL2Z0ajdO1YXEmgUwVLJQZk99twqbu4LZ0-F4p33TQJ7QqDflA97Tak2wdzVjd7D6iEC64yIOSit1lV1-WpiK9Wn7CpzGFOxZ4ctZfwnVdNS-5NOZhvjbtAuxp4mFmH9aOhUguW1DgEE7ZqzLzrnKwh05NXjxXuVb0Szd2tYagbXwJpOc72UMtPzxRXyGACVc43HSRsJEgRNEDYEMr8mfnnpyiy7-yCJanX1xJylrLyHwTs" />

                <ItemCard title="Qızıl Cəngavər" price="1200" img="https://lh3.googleusercontent.com/aida-public/AB6AXuB3mtbv5aVE9dRI0h1wQ68CqunPJfus1R6eeyAO9SzAm2TuqwnCJbbo1VQp_uVi4eY9BaA5raIaXyZbP_allIsBWSVgROplmEOqUf3Mfij1wMShsHMymcFdsaEsX-Ncd-WV9Zkka2nN2DkrIYKPGAq9fK0PFkld_jkARd0MX5tazri-fYp3xZ8akSfgj4F_L7bzfmyslqcFcTAR-bKTS_XoaIJf1O_uII6HMRtKhJ_wLCBT_aoseXChji1Y0v1mh6KYhUh3rQE_5gZf" />

            </div>
            <ShopFooter/>
        </div>
    );
}
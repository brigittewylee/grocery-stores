
type StoreCardProps = {
    storeName: string;
    storeIcon: string;
    storeLink: string;
};

export function StoreCard({ storeName, storeIcon, storeLink }: StoreCardProps) {
    return (
        <div className="w-full h-full">
            <a href={storeLink} target="_blank" rel="noopener noreferrer" className="block overflow-hidden">
                <div className="flex flex-col bg-white rounded-2xl h-20 pb-2 justify-center">
                    <div className="flex border-t border-zinc-200 pt-2 items-center justify-center">
                        <div className="flex flex-row gap-3 items-center w-[160px] justify-start">
                            <div className="h-16 w-16 bg-white p-1">
                                <img src={storeIcon} className="h-full w-full rounded-full object-contain"></img>
                            </div>
                            <h2 className="font-bold">{storeName}</h2>
                        </div>
                    </div>
                </div>
            </a>
        </div>
    )
}

"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { toast } from "sonner"

interface TocItem {
    time: string
    text: string
}

function convertTimestampToSeconds(timestamp: string) {
    const [minutes, seconds] = timestamp.split(":").map(Number)
    return minutes * 60 + seconds
}

export default function YouTubeTimestampsEditor() {
    const [videoUrl, setVideoUrl] = useState("")
    const [tocItems, setTocItems] = useState<TocItem[]>([])
    const [currentTime, setCurrentTime] = useState("")
    const [currentText, setCurrentText] = useState("")

    const videoId = (() => {
        const match = videoUrl.match(/[?&]v=([^&]+)|youtu\.be\/([^?&]+)/)
        return match ? match[1] || match[2] : ""
    })()

    const handleAddItem = () => {
        if (!currentTime.match(/^\d{1,2}:\d{2}$/)) {
            toast.error("Invalid format. Use 'mm:ss'.")
            return
        }
        setTocItems([...tocItems, { time: currentTime, text: currentText }])
        setCurrentTime("")
        setCurrentText("")
    }

    const exportMarkdown = () => {
        const baseUrl = `https://youtu.be/${videoId}`
        const markdown = tocItems
            .map(({ time, text }) => {
                const seconds = convertTimestampToSeconds(time)
                return `- [${time}](${baseUrl}?t=${seconds}) ${text}`
            })
            .join("\n")
        navigator.clipboard.writeText(markdown)
        toast.success("Copied to clipboard!")
    }

    const exportHtml = () => {
        const baseUrl = `https://youtu.be/${videoId}`
        const html = tocItems
            .map(({ time, text }) => {
                const seconds = convertTimestampToSeconds(time)
                return `<li><a href=\"${baseUrl}?t=${seconds}\">${time}</a> ${text}</li>`
            })
            .join("\n")
        const fullHtml = `<ul>\n${html}\n</ul>`
        navigator.clipboard.writeText(fullHtml)
        toast.success("Copied to clipboard!")
    }

    return (
        <div className="space-y-6 max-w-2xl mx-auto p-4">
            <h1 className="text-2xl font-bold text-center">YouTube Timestamps Editor</h1>
            <Card>
                <CardContent className="p-4 space-y-4">
                    <Input
                        placeholder="Paste YouTube URL here"
                        value={videoUrl}
                        onChange={(e) => setVideoUrl(e.target.value)}
                    />

                    <div className="aspect-video border rounded flex items-center justify-center">
                        {videoId ? (
                            <iframe
                                className="w-full h-full rounded"
                                src={`https://www.youtube.com/embed/${videoId}`}
                                title="YouTube video preview"
                                allowFullScreen
                            />
                        ) : (
                            <span className="text-gray-500">Video Preview</span>
                        )}
                    </div>

                    <div className="flex gap-2">
                        <Input
                            placeholder="mm:ss"
                            value={currentTime}
                            onChange={(e) => setCurrentTime(e.target.value)}
                        />
                        <Input
                            placeholder="Description"
                            value={currentText}
                            onChange={(e) => setCurrentText(e.target.value)}
                        />
                        <Button onClick={handleAddItem}>Add</Button>
                    </div>
                </CardContent>
            </Card>

            {tocItems.length > 0 && (
                <Card>
                    <CardContent className="p-4 space-y-2">
                        <h2 className="font-bold text-lg">Timestamps Table Of Contents</h2>
                        <ul className="list-disc pl-4">
                            {tocItems.map((item, idx) => (
                                <li key={idx}>
                                    <a
                                        href={`https://youtu.be/${videoId}?t=${convertTimestampToSeconds(item.time)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 underline"
                                    >
                                        {item.time}
                                    </a>
                                    {item.text}
                                </li>
                            ))}
                        </ul>
                        <div className="flex gap-2 pt-2">
                            <Button onClick={exportMarkdown}>Copy Markdown</Button>
                            <Button onClick={exportHtml} variant="secondary">
                                Copy HTML
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}

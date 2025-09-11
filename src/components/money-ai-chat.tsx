'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Bot, Send, User } from 'lucide-react'
import { useState } from 'react'

interface ChatMessage {
  id: string
  type: 'user' | 'ai'
  content: string
  timestamp: Date
  aiResponse?: {
    image?: string
    text: string
  }
}

export function MoneyAIChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: 'Tôi đã phân tích chi tiêu của bạn',
        timestamp: new Date(),
        aiResponse: {
          image: '📊', // Using emoji as placeholder for chart
          text: `Bạn đã tiêu 485,000đ hôm nay\nCòn lại trong ngân sách: 1,515,000đ`
        }
      }
      setMessages((prev) => [...prev, aiMessage])
      setIsLoading(false)
    }, 1500)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage()
    }
  }

  return (
    <Card className='w-full'>
      <CardHeader>
        <CardTitle className='flex items-center space-x-2 text-lg'>
          <Bot className='h-5 w-5 text-blue-600' />
          <span>Chat với MoneyAI</span>
        </CardTitle>
      </CardHeader>
      <CardContent className='space-y-4'>
        {/* Chat Messages */}
        <div className='max-h-[400px] min-h-[200px] space-y-3 overflow-y-auto rounded-lg bg-gray-50 p-4'>
          {messages.length === 0 ? (
            <div className='flex h-32 items-center justify-center text-gray-500'>
              <p>Hỏi MoneyAI về tình hình tài chính của bạn</p>
            </div>
          ) : (
            messages.map((message) => (
              <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                  <div className={`flex items-start space-x-2 ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full ${message.type === 'user' ? 'bg-blue-600 text-white' : 'bg-purple-600 text-white'}`}>
                      {message.type === 'user' ? <User className='h-4 w-4' /> : <Bot className='h-4 w-4' />}
                    </div>
                    <div>
                      <div className={`rounded-lg px-4 py-2 ${message.type === 'user' ? 'bg-blue-600 text-white' : 'border border-gray-200 bg-white'}`}>
                        <p className='text-sm'>{message.content}</p>
                      </div>

                      {/* AI Response Template */}
                      {message.type === 'ai' && message.aiResponse && (
                        <div className='mt-3 rounded-lg border border-purple-100 bg-gradient-to-r from-purple-50 to-blue-50 p-4'>
                          <div className='flex items-center space-x-3'>
                            <div className='text-3xl'>{message.aiResponse.image}</div>
                            <div className='flex-1'>
                              <p className='text-sm font-medium whitespace-pre-line text-gray-800'>{message.aiResponse.text}</p>
                            </div>
                          </div>
                        </div>
                      )}

                      <p className='mt-1 text-xs text-gray-500'>
                        {message.timestamp.toLocaleTimeString('vi-VN', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}

          {isLoading && (
            <div className='flex justify-start'>
              <div className='flex items-center space-x-2'>
                <div className='flex h-8 w-8 items-center justify-center rounded-full bg-purple-600 text-white'>
                  <Bot className='h-4 w-4' />
                </div>
                <div className='rounded-lg border border-gray-200 bg-white px-4 py-2'>
                  <div className='flex space-x-1'>
                    <div className='h-2 w-2 animate-bounce rounded-full bg-gray-400'></div>
                    <div className='h-2 w-2 animate-bounce rounded-full bg-gray-400' style={{ animationDelay: '0.1s' }}></div>
                    <div className='h-2 w-2 animate-bounce rounded-full bg-gray-400' style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className='flex space-x-2'>
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder='Hỏi về tình hình tài chính của bạn...'
            className='flex-1'
            disabled={isLoading}
          />
          <Button onClick={handleSendMessage} disabled={!inputValue.trim() || isLoading} size='icon' className='shrink-0'>
            <Send className='h-4 w-4' />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

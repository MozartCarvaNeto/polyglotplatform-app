import React, { useState, useEffect } from 'react'
import { quizDatabase } from '../utils/constants'

const Quizzes = ({ user, showToast }) => {
  const [selectedLanguage, setSelectedLanguage] = useState('')
  const [currentQuiz, setCurrentQuiz] = useState(null)
  const [quizResults, setQuizResults] = useState([])

  const startQuiz = (language) => {
    const questions = [...quizDatabase[language]]
    questions.sort(() => Math.random() - 0.5)
    const selectedQuestions = questions.slice(0, 10)

    setCurrentQuiz({
      language: language,
      questions: selectedQuestions,
      currentQuestionIndex: 0,
      score: 0,
      selectedAnswer: null,
      isAnswered: false
    })
    setSelectedLanguage(language)
  }

  const handleAnswerSelect = (answer) => {
    if (currentQuiz.isAnswered) return

    const updatedQuiz = { ...currentQuiz }
    updatedQuiz.selectedAnswer = answer
    updatedQuiz.isAnswered = true

    if (answer === currentQuiz.questions[currentQuiz.currentQuestionIndex].a) {
      updatedQuiz.score += 10
    }

    setCurrentQuiz(updatedQuiz)
  }

  const nextQuestion = () => {
    if (!currentQuiz.isAnswered) return

    if (currentQuiz.currentQuestionIndex < currentQuiz.questions.length - 1) {
      setCurrentQuiz({
        ...currentQuiz,
        currentQuestionIndex: currentQuiz.currentQuestionIndex + 1,
        selectedAnswer: null,
        isAnswered: false
      })
    } else {
      finishQuiz()
    }
  }

  const prevQuestion = () => {
    if (currentQuiz.currentQuestionIndex > 0) {
      setCurrentQuiz({
        ...currentQuiz,
        currentQuestionIndex: currentQuiz.currentQuestionIndex - 1,
        selectedAnswer: null,
        isAnswered: false
      })
    }
  }

  const finishQuiz = () => {
    const percentage = (currentQuiz.score / (currentQuiz.questions.length * 10)) * 100
    const result = {
      language: currentQuiz.language,
      score: currentQuiz.score,
      total: currentQuiz.questions.length * 10,
      percentage: percentage,
      date: new Date().toISOString()
    }

    // Salvar resultado
    const savedResults = JSON.parse(localStorage.getItem('polyglotQuizResults') || '[]')
    savedResults.push({
      ...result,
      userId: user?.uid,
      userName: user?.displayName
    })
    localStorage.setItem('polyglotQuizResults', JSON.stringify(savedResults))

    setQuizResults(savedResults)
    setCurrentQuiz(null)
    showToast(`Quiz concluído! Sua pontuação: ${currentQuiz.score}/${currentQuiz.questions.length * 10}`, 'success')
  }

  const loadQuizResults = () => {
    const savedResults = JSON.parse(localStorage.getItem('polyglotQuizResults') || '[]')
    setQuizResults(savedResults)
  }

  useEffect(() => {
    loadQuizResults()
  }, [])

  const renderQuizQuestion = () => {
    if (!currentQuiz) return null

    const currentQ = currentQuiz.questions[currentQuiz.currentQuestionIndex]
    const progress = ((currentQuiz.currentQuestionIndex + 1) / currentQuiz.questions.length) * 100

    return (
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold">Quiz de {currentQuiz.language}</h3>
          <div className="text-right">
            <p className="text-gray-600">
              Questão {currentQuiz.currentQuestionIndex + 1}/{currentQuiz.questions.length}
            </p>
            <p className="text-gray-800 font-bold">Pontuação: {currentQuiz.score}</p>
          </div>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2.5 mb-6">
          <div 
            className="bg-purple-600 h-2.5 rounded-full" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <div className="mb-6">
          <h4 className="text-lg font-medium text-gray-800 mb-4">{currentQ.q}</h4>
          <div className="space-y-3">
            {currentQ.o.map((option, index) => (
              <button
                key={index}
                className={`w-full text-left p-3 border rounded-lg hover:bg-gray-50 transition duration-200 ${
                  currentQuiz.isAnswered && option === currentQ.a 
                    ? 'bg-green-100 border-green-500' 
                    : currentQuiz.isAnswered && currentQuiz.selectedAnswer === option && option !== currentQ.a
                    ? 'bg-red-100 border-red-500'
                    : ''
                }`}
                onClick={() => handleAnswerSelect(option)}
                disabled={currentQuiz.isAnswered}
              >
                {String.fromCharCode(65 + index)}. {option}
              </button>
            ))}
          </div>
        </div>

        {currentQuiz.isAnswered && (
          <div className={`p-3 rounded-lg mb-4 ${
            currentQuiz.selectedAnswer === currentQ.a 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {currentQuiz.selectedAnswer === currentQ.a ? (
              <><i className="fas fa-check-circle mr-2"></i> Resposta correta!</>
            ) : (
              <><i className="fas fa-times-circle mr-2"></i> Resposta incorreta! A resposta correta é: {currentQ.a}</>
            )}
          </div>
        )}

        <div className="flex justify-between">
          <button
            className={`bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition duration-200 ${
              currentQuiz.currentQuestionIndex === 0 ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            onClick={prevQuestion}
            disabled={currentQuiz.currentQuestionIndex === 0}
          >
            <i className="fas fa-arrow-left mr-2"></i>Anterior
          </button>
          <button
            className={`bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition duration-200 ${
              !currentQuiz.isAnswered ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            onClick={nextQuestion}
            disabled={!currentQuiz.isAnswered}
          >
            {currentQuiz.currentQuestionIndex === currentQuiz.questions.length - 1 ? (
              'Finalizar Quiz'
            ) : (
              <>Próxima <i className="fas fa-arrow-right ml-2"></i></>
            )}
          </button>
        </div>
      </div>
    )
  }

  const renderLanguageSelection = () => (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-4">Escolha um Idioma para o Quiz</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.keys(quizDatabase).map(lang => (
          <button
            key={lang}
            className="language-option bg-gray-100 hover:bg-purple-100 text-gray-800 font-semibold py-3 px-4 rounded-lg transition duration-200"
            onClick={() => startQuiz(lang)}
          >
            <i className="fas fa-language mr-2"></i>{lang}
          </button>
        ))}
      </div>
    </div>
  )

  const topResults = quizResults
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h2 className="text-3xl font-bold text-gray-800">Quizzes Interativos</h2>
      <p className="text-gray-600">Teste seu conhecimento em diferentes idiomas com nossos quizzes dinâmicos!</p>

      {!currentQuiz ? renderLanguageSelection() : renderQuizQuestion()}

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-4">Ranking de Pontuações</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Usuário</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Idioma</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pontuação</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {topResults.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
                    Nenhuma pontuação registrada ainda. Seja o primeiro a fazer um quiz!
                  </td>
                </tr>
              ) : (
                topResults.map((result, index) => (
                  <tr key={index} className={result.userId === user?.uid ? 'bg-purple-50' : ''}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-purple-100 rounded-full">
                          <span className={`font-bold ${index < 3 ? 'text-yellow-500' : 'text-purple-600'}`}>
                            {index + 1}
                          </span>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{result.userName}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{result.language}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 font-bold">{result.score} pontos</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(result.date).toLocaleDateString('pt-BR')}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Quizzes
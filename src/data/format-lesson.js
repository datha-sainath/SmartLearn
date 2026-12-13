export function formatLesson(item) {
  const { practice, lines, flow } = item
  return {
    ...item,
    diagramTitle: item.title + ' step by step',
    diagram: flow.map(([title, text]) => ({title, text})),
    codeTitle: item.codeTitle || 'Work through the example',
    code: lines.map(([line]) => line),
    explanation: lines.map(([, note]) => note),
    interview: item.interview.map(([q,a],i) => [['Easy','Medium','Hard'][i],q,a]),
    quiz: item.quiz.map(([question,right,wrongA,wrongB,reason],i) => {
      const answer = (item.id.length + i) % 3
      const choices = [wrongA, wrongB]
      choices.splice(answer,0,right)
      return {question,choices,answer,reason}
    }),
    practice: {title: practice[0], steps: practice[1], solution: practice[2]}
  }
}

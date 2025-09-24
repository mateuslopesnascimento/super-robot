const express = require('express')
const app = express()
const port = 3000

const taskMock = "Task Mock For Test"

const getAllTasksMock = async (input) => {
  return [taskMock]
}

const getTaskMock = async (input) => {
  return taskMock
}

const createTaskMock = async (input) => {
  return input
}

const putTaskMock = async (input, id) => {
  return input
}
const deleteTaskMock = async (id) => {
  return undefined
}

const mainPath = "/api/v1/tasks";
const pathWithTaskId = `${mainPath}/:taskId`

app.post(mainPath, async (req, res) => {
  const task = req.body
  const response = await createTaskMock(task)
  res.json(response).status(201)
})
app.get(mainPath, async (req, res) => {
  const response = await getTaskMock()
  res.json(response).status(200)

})

app.get(pathWithTaskId, async (req, res) => {
  const taskId = req.params.taskId
  const response = await getAllTasksMock(taskId)
  res.json(response).status(200)
})

app.put(pathWithTaskId, async (req, res) => {
  const taskId = req.params.taskId
  const body = req.body
  const response = await putTaskMock(body, taskId)
  res.json(response).status(200)
})

app.delete(pathWithTaskId, async (req, res) => {
  const taskId = req.params.taskId
  await deleteTaskMock(taskId)
  res.send().status(204)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

import instance from '@/util/axios'

export const findAll = () => {
  return instance.get('/user/list')
}

export const signin = (args: any) => {
  return instance.post('/user/signin', args)
}
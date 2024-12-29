/**
 *
 * $END$
 * @author tylerzzheng
 */

import { reactive, toRefs } from 'vue'
import axios from 'axios'

interface IResult<T> {
  result: T | null,
  error: any,
  loading: boolean,
}

export const useUrlLoader = <T>(url: string) => {
  const data = reactive<IResult<T>>({
    result: null,
    error: null,
    loading: true,
  })
  axios.get(url).then((rawData) => {
    data.result = rawData.data
  }).catch((err) => {
    data.error = err
  }).finally(() => {
    data.loading = false
  })

  return toRefs(data)
}

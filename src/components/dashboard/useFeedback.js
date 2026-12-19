import { createContext, useContext } from 'react'

export const FeedbackContext = createContext(null)
/** const save = useFeedback(); save(() => db.update(...), 'Saved') */
export const useFeedback = () => useContext(FeedbackContext)

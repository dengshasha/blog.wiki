// fetch.ts

import { useEffect } from "react"

function getUserInfo(userID) {
    return new Promise((resove, reject) => {
        // fetch({
        //     method: 'get'
        // }).then 
        resolve({
            userId: '123',
            userName: 'test',
            birthDate: '2002/01/01'
        })
    })
}

enum STATUS  {
    INITIAL = 0,
    LOADING = 1,
    FAIL = 2,
    SUCCESS = 3
}
const Loading = () => {
    return hlelo
}
const UserProfile = ({userID}) => {
    const [userData, setUserData] = useState(null)
    const [status, setStatus] = useState(STATUS.INITIAL)

    useEffect(() => {
        setStatus(STATUS.LOADING)
        async function getData() {
            await getUserInfo(userID)
        }
        getData()
        // getUserInfo(userID).then(res => {
        //     setStatus(STATUS.SUCCESS)
        //     setUserData(res)

        // }).catch(e => {
        //     setStatus(STATUS.FAIL)
        // })
    }, [])
    if(status === STATUS.LOADING) return <Loading />
    
    return userData ? (
        <div>

        </div>
    ) : null
}

// setInterval 问题 chrome浏览器 
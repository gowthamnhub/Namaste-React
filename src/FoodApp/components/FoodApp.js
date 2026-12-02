/* 
Header 
    - left side logo 
    - right side nav items (Home, About, Contact, Cart)
Body 
    - body container 
    - search bar
    - restaurant container
        -  restaurant card
            - image
            - name of restaurant
            - rating
            - cuisine
    - footer
        - copyright
        - links
        - address   
        - contact info
*/

import { Body } from "./Body";
import Header, {Header2} from "./Header";

export const FoodApp = () => {
return ( 
    <>
    <Header />
    <Body />
    </>
)
}
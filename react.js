const reactelement = {
    type : 'a',
    props : {
        href:'https://google.com',
        target : '_blank'
    },
    children: 'Click me to visit Google'
}
const maincontainer = document.querySelector('#root')

function customrender(reactelement, container){
    const domelement = document.createElement(reactelement.type)
    domelement.innerHTML = reactelement.children

    // domelement.setAttribute('href', reactelement.props.href)
    // domelement.setAttribute('target', reactelement.props.target)

    for(let prop in reactelement.props){
        if (prop == reactelement.props.children) continue;
        domelement.setAttribute(prop, reactelement.props[prop])


    }

    container.appendChild(domelement)    
}

customrender(reactelement,maincontainer)
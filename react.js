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
    domelement.setAttribute('href', reactelement.props.href)
    domelement.setAttribute('target', reactelement.props.target)

    container.appendChild(domelement)    
}

customrender(reactelement,maincontainer)
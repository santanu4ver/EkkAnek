import React from 'react';

class BasePureComponent extends React.PureComponent
{
    _bind(...methods) 
    {
        methods.forEach(method => this[method] = this[method].bind(this));
    }
}

export default BasePureComponent;
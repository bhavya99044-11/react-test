import React from 'react'
import icons from '../../assets/svg'
import classNames from 'classnames';

const IconComponent = ({icon,className}) => {

    const Icon = icons[icon];

      if (!Icon) return null;

  return <img src={Icon} className={classNames('dark:bg-white/70 dark:p-[1px] object-fit dark:rounded-full',className)} alt={icon} />
}

export default IconComponent
